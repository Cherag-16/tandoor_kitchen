import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { adminStatusPatchSchema } from "@/lib/validations/bookings";
import { parseBoundedJson, requireAdmin, writeAuditLog } from "@/lib/security/serverGuard";
import { sendReservationStatusEmail } from "@/lib/email/resend";

export async function GET(req: NextRequest) {
  try {
    await requireAdmin(req);
    const db = getAdminDb();

    const dateFilter = req.nextUrl.searchParams.get("date");
    const experienceFilter = req.nextUrl.searchParams.get("experience");
    const statusFilter = req.nextUrl.searchParams.get("status");
    const search = (req.nextUrl.searchParams.get("search") || "").trim().toLowerCase();
    const limitParam = Math.min(Number(req.nextUrl.searchParams.get("limit") || 50), 100);

    const snap = await db
      .collection("reservations")
      .orderBy("createdAt", "desc")
      .limit(200)
      .get();

    let items = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Array<Record<string, unknown>>;

    if (dateFilter) {
      items = items.filter((item) => item.date === dateFilter);
    }
    if (experienceFilter === "kitchen" || experienceFilter === "bar") {
      items = items.filter((item) => item.experience === experienceFilter);
    }
    if (statusFilter && statusFilter !== "all") {
      items = items.filter((item) => item.status === statusFilter);
    }
    if (search) {
      items = items.filter((item) => {
        const hay = `${item.name || ""} ${item.email || ""} ${item.phone || ""} ${item.referenceId || ""}`.toLowerCase();
        return hay.includes(search);
      });
    }

    items = items.slice(0, limitParam);

    return NextResponse.json({ items, total: items.length });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    if (msg === "FIREBASE_NOT_CONFIGURED") {
      return NextResponse.json({ error: "Firebase not configured" }, { status: 503 });
    }
    return NextResponse.json({ error: "Failed to load reservations" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    const body = await parseBoundedJson<{ referenceId?: string; status?: string; staffNote?: string; sendEmail?: boolean }>(req, 8192);
    if (!body.referenceId) {
      return NextResponse.json({ error: "referenceId is required" }, { status: 400 });
    }
    const parsed = adminStatusPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid status payload" }, { status: 400 });
    }

    const db = getAdminDb();
    const ref = db.collection("reservations").doc(body.referenceId);
    const snap = await ref.get();
    if (!snap.exists) {
      return NextResponse.json({ error: "Reservation not found" }, { status: 404 });
    }

    const existing = snap.data()!;
    const now = new Date().toISOString();
    await ref.update({
      status: parsed.data.status,
      staffNote: parsed.data.staffNote || existing.staffNote || "",
      updatedAt: now,
      updatedBy: admin.email,
    });

    await writeAuditLog({
      actorUid: admin.uid,
      actorEmail: admin.email,
      action: `reservation_status_${parsed.data.status}`,
      targetCollection: "reservations",
      targetId: body.referenceId,
      details: { previousStatus: existing.status, newStatus: parsed.data.status },
    });

    let emailResult = null;
    if (parsed.data.sendEmail !== false && parsed.data.status !== "pending") {
      emailResult = await sendReservationStatusEmail({
        referenceId: body.referenceId,
        name: existing.name,
        email: existing.email,
        date: existing.date,
        time: existing.time,
        partySize: existing.partySize,
        experience: existing.experience,
        status: parsed.data.status,
        staffNote: parsed.data.staffNote,
      });
    }

    return NextResponse.json({
      ok: true,
      referenceId: body.referenceId,
      status: parsed.data.status,
      emailResult,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return NextResponse.json({ error: "Failed to update reservation" }, { status: 500 });
  }
}

