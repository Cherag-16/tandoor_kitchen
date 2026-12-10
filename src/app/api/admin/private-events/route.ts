import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { adminStatusPatchSchema } from "@/lib/validations/bookings";
import { parseBoundedJson, requireAdmin, writeAuditLog } from "@/lib/security/serverGuard";

export async function GET(req: NextRequest) {
  try {
    await requireAdmin(req);
    const db = getAdminDb();
    const statusFilter = req.nextUrl.searchParams.get("status");
    const limitParam = Math.min(Number(req.nextUrl.searchParams.get("limit") || 50), 100);

    const snap = await db
      .collection("private_dining_inquiries")
      .orderBy("createdAt", "desc")
      .limit(200)
      .get();

    let items = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Array<Record<string, unknown>>;
    if (statusFilter && statusFilter !== "all") {
      items = items.filter((item) => item.status === statusFilter);
    }
    return NextResponse.json({
      items: items.slice(0, limitParam),
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    if (msg === "FIREBASE_NOT_CONFIGURED") {
      return NextResponse.json({ error: "Firebase not configured" }, { status: 503 });
    }
    return NextResponse.json({ error: "Failed to load private dining requests" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    const body = await parseBoundedJson<{ referenceId?: string; status?: string; staffNote?: string }>(req, 8192);
    if (!body.referenceId) {
      return NextResponse.json({ error: "referenceId is required" }, { status: 400 });
    }
    const parsed = adminStatusPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid status payload" }, { status: 400 });
    }

    const db = getAdminDb();
    const ref = db.collection("private_dining_inquiries").doc(body.referenceId);
    const snap = await ref.get();
    if (!snap.exists) {
      return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
    }

    await ref.update({
      status: parsed.data.status,
      staffNote: parsed.data.staffNote || snap.data()?.staffNote || "",
      updatedAt: new Date().toISOString(),
      updatedBy: admin.email,
    });

    await writeAuditLog({
      actorUid: admin.uid,
      actorEmail: admin.email,
      action: `private_dining_status_${parsed.data.status}`,
      targetCollection: "private_dining_inquiries",
      targetId: body.referenceId,
    });

    return NextResponse.json({ ok: true, referenceId: body.referenceId, status: parsed.data.status });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return NextResponse.json({ error: "Failed to update private dining enquiry" }, { status: 500 });
  }
}

