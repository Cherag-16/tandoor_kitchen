import { NextRequest, NextResponse } from "next/server";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { cateringInquirySchema } from "@/lib/validations/bookings";
import {
  checkAndMarkDuplicateSubmission,
  enforceRateLimit,
  generateReferenceCode,
  parseBoundedJson,
  saveDedupMarker,
} from "@/lib/security/serverGuard";
import { isResendConfigured, sendCateringEmails } from "@/lib/email/resend";

export async function POST(req: NextRequest) {
  try {
    const allowed = await enforceRateLimit(req, "catering", 6, 60_000);
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many enquiries sent. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await parseBoundedJson<Record<string, unknown>>(req, 32_768);
    const parsed = cateringInquirySchema.safeParse(body);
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
    if (data.eventDate < todayStr) {
      return NextResponse.json(
        { error: "Event date cannot be in the past." },
        { status: 400 }
      );
    }

    if (!isFirebaseAdminConfigured()) {
      if (isResendConfigured()) {
        const referenceId = generateReferenceCode("CAT");
        const emailResult = await sendCateringEmails({
          referenceId,
          name: data.name,
          email: data.email,
          phone: data.phone,
          eventDate: data.eventDate,
          eventTime: data.eventTime,
          eventType: data.eventType,
          guestCount: data.guestCount,
          serviceType: data.serviceType,
          venueAddress: data.venueAddress,
          dietaryPreferences: data.dietaryPreferences,
          selectedDishes: data.selectedDishes,
          additionalNotes: data.additionalNotes,
        });
        if (!emailResult.staff.sent) {
          return NextResponse.json(
            {
              error: `Could not deliver catering email (${emailResult.staff.error || "email provider error"}). Please call 905-582-1253 or email tanduroakville@gmail.com.`,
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
              ? "Your catering enquiry was emailed to tanduroakville@gmail.com, though the guest copy could not be sent right now."
              : undefined,
          },
          { status: 201 }
        );
      }

      return NextResponse.json(
        {
          error:
            "Online catering enquiry storage is not configured yet. Please call 905-582-1253 or email tanduroakville@gmail.com.",
          code: "BACKEND_UNCONFIGURED",
        },
        { status: 503 }
      );
    }

    const dedupPayload = {
      email: data.email.toLowerCase(),
      eventDate: data.eventDate,
      serviceType: data.serviceType,
      guestCount: data.guestCount,
    };
    const existingRef = await checkAndMarkDuplicateSubmission("catering", dedupPayload);
    if (existingRef) {
      return NextResponse.json(
        {
          ok: true,
          duplicate: true,
          referenceId: existingRef,
          status: "pending",
          message: "Your catering enquiry was already received.",
        },
        { status: 200 }
      );
    }

    const referenceId = generateReferenceCode("CAT");
    const now = new Date().toISOString();
    const db = getAdminDb();

    await db.collection("catering_inquiries").doc(referenceId).set({
      referenceId,
      name: data.name,
      email: data.email.toLowerCase(),
      phone: data.phone,
      eventDate: data.eventDate,
      eventTime: data.eventTime,
      eventType: data.eventType,
      guestCount: data.guestCount,
      serviceType: data.serviceType,
      venueAddress: data.venueAddress,
      dietaryPreferences: data.dietaryPreferences,
      selectedDishes: data.selectedDishes,
      additionalNotes: data.additionalNotes || "",
      status: "pending",
      createdAt: now,
      updatedAt: now,
    });

    await saveDedupMarker("catering", dedupPayload, referenceId);

    const emailResult = await sendCateringEmails({
      referenceId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      eventDate: data.eventDate,
      eventTime: data.eventTime,
      eventType: data.eventType,
      guestCount: data.guestCount,
      serviceType: data.serviceType,
      venueAddress: data.venueAddress,
      dietaryPreferences: data.dietaryPreferences,
      selectedDishes: data.selectedDishes,
      additionalNotes: data.additionalNotes,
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
            ? "Your enquiry was saved safely, though automated email confirmation could not be delivered right now."
            : undefined,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof Error && err.message === "PAYLOAD_TOO_LARGE") {
      return NextResponse.json({ error: "Payload too large" }, { status: 413 });
    }
    console.error("POST /api/catering error:", err);
    return NextResponse.json(
      { error: "Unable to save catering enquiry right now." },
      { status: 500 }
    );
  }
}

