import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { restaurantSettingsSchema } from "@/lib/validations/bookings";
import { parseBoundedJson, requireAdmin, writeAuditLog } from "@/lib/security/serverGuard";
import { restaurantInfo } from "@/data/restaurantInfo";

export async function GET(req: NextRequest) {
  try {
    await requireAdmin(req);
    const db = getAdminDb();
    const snap = await db.collection("restaurant_settings").doc("public").get();
    const defaults = {
      phoneFormatted: restaurantInfo.phoneFormatted,
      email: restaurantInfo.email,
      cateringEmail: restaurantInfo.cateringEmail,
      hoursDisplay: "Daily: 12:00 PM – 10:00 PM",
      reservationsPaused: false,
      maxOnlinePartySize: 12,
      noticeBanner: "",
    };
    return NextResponse.json({
      settings: snap.exists ? { ...defaults, ...snap.data() } : defaults,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    if (msg === "FIREBASE_NOT_CONFIGURED") {
      return NextResponse.json({ error: "Firebase not configured" }, { status: 503 });
    }
    return NextResponse.json({ error: "Failed to load settings" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const admin = await requireAdmin(req, ["owner", "admin"]);
    const body = await parseBoundedJson<Record<string, unknown>>(req, 8192);
    const parsed = restaurantSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid settings", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const db = getAdminDb();
    await db
      .collection("restaurant_settings")
      .doc("public")
      .set({ ...parsed.data, updatedAt: new Date().toISOString(), updatedBy: admin.email }, { merge: true });

    await writeAuditLog({
      actorUid: admin.uid,
      actorEmail: admin.email,
      action: "restaurant_settings_update",
      targetCollection: "restaurant_settings",
      targetId: "public",
      details: parsed.data,
    });

    return NextResponse.json({ ok: true, settings: parsed.data });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return NextResponse.json({ error: "Failed to save settings" }, { status: 500 });
  }
}

