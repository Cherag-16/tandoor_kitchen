import { NextRequest, NextResponse } from "next/server";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { privateDiningSchema } from "@/lib/validations/bookings";
import {
  checkAndMarkDuplicateSubmission,
  enforceRateLimit,
  generateReferenceCode,
  parseBoundedJson,
  saveDedupMarker,
} from "@/lib/security/serverGuard";
import { isResendConfigured, sendPrivateDiningEmails } from "@/lib/email/resend";

export async function POST(req: NextRequest) {
  try {
    const allowed = await enforceRateLimit(req, "private-events", 6, 60_000);
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many enquiries sent. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await parseBoundedJson<Record<string, unknown>>(req, 24_576);
    const parsed = privateDiningSchema.safeParse(body);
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
        const referenceId = generateReferenceCode("EVT");
        const emailResult = await sendPrivateDiningEmails({
          referenceId,
          name: data.name,
          email: data.email,
          phone: data.phone,
          company: data.company,
          eventDate: data.eventDate,
          eventTime: data.eventTime,
          guestCount: data.guestCount,
          preferredSpace: data.preferredSpace,
          eventType: data.eventType,
          menuPreference: data.menuPreference,
          additionalNotes: data.additionalNotes,
        });
        if (!emailResult.staff.sent) {
          return NextResponse.json(
            {
              error: `Could not deliver private dining email (${emailResult.staff.error || "email provider error"}). Please call 905-582-1253 or email tanduroakville@gmail.com.`,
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
            "Online private dining enquiry storage is not configured yet. Please call 905-582-1253 or email tanduroakville@gmail.com.",
          code: "BACKEND_UNCONFIGURED",
        },
        { status: 503 }
      );
    }

    const dedupPayload = {
      email: data.email.toLowerCase(),
      eventDate: data.eventDate,
      preferredSpace: data.preferredSpace,
    };
    const existingRef = await checkAndMarkDuplicateSubmission("private-dining", dedupPayload);
    if (existingRef) {
      return NextResponse.json(
        {
          ok: true,
          duplicate: true,
          referenceId: existingRef,
          status: "pending",
          message: "Your private dining request was already received.",
        },
        { status: 200 }
      );
    }

    const referenceId = generateReferenceCode("EVT");
    const now = new Date().toISOString();
    const db = getAdminDb();

    await db.collection("private_dining_inquiries").doc(referenceId).set({
      referenceId,
      name: data.name,
      email: data.email.toLowerCase(),
      phone: data.phone,
      company: data.company || "",
      eventDate: data.eventDate,
      eventTime: data.eventTime,
      guestCount: data.guestCount,
      preferredSpace: data.preferredSpace,
      eventType: data.eventType,
      menuPreference: data.menuPreference || "",
      additionalNotes: data.additionalNotes || "",
      status: "pending",
      createdAt: now,
      updatedAt: now,
    });

    await saveDedupMarker("private-dining", dedupPayload, referenceId);

    const emailResult = await sendPrivateDiningEmails({
      referenceId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company,
      eventDate: data.eventDate,
      eventTime: data.eventTime,
      guestCount: data.guestCount,
      preferredSpace: data.preferredSpace,
      eventType: data.eventType,
      menuPreference: data.menuPreference,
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
            ? "Your request was saved safely, though automated email confirmation could not be sent right now."
            : undefined,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof Error && err.message === "PAYLOAD_TOO_LARGE") {
      return NextResponse.json({ error: "Payload too large" }, { status: 413 });
    }
    console.error("POST /api/private-events error:", err);
    return NextResponse.json(
      { error: "Unable to save private dining request right now." },
      { status: 500 }
    );
  }
}

