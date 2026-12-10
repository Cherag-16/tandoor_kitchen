import { NextRequest, NextResponse } from "next/server";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { reservationSchema } from "@/lib/validations/bookings";
import {
  checkAndMarkDuplicateSubmission,
  enforceRateLimit,
  generateReferenceCode,
  parseBoundedJson,
  saveDedupMarker,
} from "@/lib/security/serverGuard";
import { isResendConfigured, sendReservationEmails } from "@/lib/email/resend";

function isWithinOperatingHours(timeStr: string): boolean {
  const [hh, mm] = timeStr.split(":").map(Number);
  if (Number.isNaN(hh) || Number.isNaN(mm)) return false;
  const mins = hh * 60 + mm;
  return mins >= 12 * 60 && mins <= 21 * 60 + 45;
}

export async function POST(req: NextRequest) {
  try {
    const allowed = await enforceRateLimit(req, "reservations", 8, 60_000);
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many booking attempts. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await parseBoundedJson<Record<string, unknown>>(req, 16_384);
    const parsed = reservationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data._gotcha) {
      return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
    }

    const todayStr = new Date().toISOString().split("T")[0];
    if (data.date < todayStr) {
      return NextResponse.json(
        { error: "Reservation date cannot be in the past." },
        { status: 400 }
      );
    }

    if (!isWithinOperatingHours(data.time)) {
      return NextResponse.json(
        { error: "Reservations are accepted daily between 12:00 PM and 9:45 PM." },
        { status: 400 }
      );
    }

    if (!isFirebaseAdminConfigured()) {
      if (isResendConfigured()) {
        const referenceId = generateReferenceCode("RES");
        const emailResult = await sendReservationEmails({
          referenceId,
          name: data.name,
          email: data.email,
          phone: data.phone,
          date: data.date,
          time: data.time,
          partySize: data.partySize,
          experience: data.experience,
          seatingPreference: data.seatingPreference,
          specialRequests: data.specialRequests,
        });
        if (!emailResult.staff.sent) {
          return NextResponse.json(
            {
              error: `Could not deliver reservation email (${emailResult.staff.error || "email provider error"}). Please call 905-582-1253 or email tanduroakville@gmail.com.`,
              code: "EMAIL_DELIVERY_FAILED",
            },
            { status: 503 }
          );
        }
        return NextResponse.json(
          {
            ok: true,
            referenceId,
            storageMode: "email-only",
            status: "pending",
            emailDelivered: emailResult.customer.sent,
            staffNotified: emailResult.staff.sent,
            emailWarning: !emailResult.customer.sent
              ? "Your request was emailed to tanduroakville@gmail.com, though the guest copy could not be sent right now."
              : undefined,
          },
          { status: 201 }
        );
      }

      return NextResponse.json(
        {
          error:
            "Online reservation storage is not configured yet. Please call 905-582-1253 or email tanduroakville@gmail.com.",
          code: "BACKEND_UNCONFIGURED",
        },
        { status: 503 }
      );
    }

    const db = getAdminDb();

    // Check optional admin reservation settings
    const settingsSnap = await db.collection("restaurant_settings").doc("public").get();
    if (settingsSnap.exists) {
      const s = settingsSnap.data();
      if (s?.reservationsPaused) {
        return NextResponse.json(
          { error: "Online reservations are temporarily paused. Please call 905-582-1253." },
          { status: 503 }
        );
      }
      if (typeof s?.maxOnlinePartySize === "number" && data.partySize > s.maxOnlinePartySize) {
        return NextResponse.json(
          {
            error: `Parties above ${s.maxOnlinePartySize} guests must submit a Private Dining enquiry or call 905-582-1253.`,
          },
          { status: 400 }
        );
      }
    }

    const dedupKeyPayload = {
      email: data.email.toLowerCase(),
      date: data.date,
      time: data.time,
      experience: data.experience,
    };
    const existingRef = await checkAndMarkDuplicateSubmission("reservation", dedupKeyPayload);
    if (existingRef) {
      return NextResponse.json(
        {
          ok: true,
          duplicate: true,
          referenceId: existingRef,
          status: "pending",
          message: "Your reservation request was already received.",
        },
        { status: 200 }
      );
    }

    const referenceId = generateReferenceCode("RES");
    const now = new Date().toISOString();

    await db.collection("reservations").doc(referenceId).set({
      referenceId,
      name: data.name,
      email: data.email.toLowerCase(),
      phone: data.phone,
      date: data.date,
      time: data.time,
      partySize: data.partySize,
      experience: data.experience,
      seatingPreference: data.seatingPreference,
      specialRequests: data.specialRequests || "",
      status: "pending",
      createdAt: now,
      updatedAt: now,
    });

    await saveDedupMarker("reservation", dedupKeyPayload, referenceId);

    // Email notification handled independently of Firestore write success
    const emailResult = await sendReservationEmails({
      referenceId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      date: data.date,
      time: data.time,
      partySize: data.partySize,
      experience: data.experience,
      seatingPreference: data.seatingPreference,
      specialRequests: data.specialRequests,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        status: "pending",
        emailDelivered: emailResult.customer.sent,
        staffNotified: emailResult.staff.sent,
        emailWarning:
          !emailResult.customer.sent || !emailResult.staff.sent
            ? "Your request is saved, though automated email confirmation could not be dispatched right now."
            : undefined,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof Error && err.message === "PAYLOAD_TOO_LARGE") {
      return NextResponse.json({ error: "Payload too large" }, { status: 413 });
    }
    console.error("POST /api/reservations error:", err);
    return NextResponse.json(
      { error: "Unable to process reservation request right now." },
      { status: 500 }
    );
  }
}

