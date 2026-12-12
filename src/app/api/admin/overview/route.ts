import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { requireAdmin } from "@/lib/security/serverGuard";

export async function GET(req: NextRequest) {
  try {
    await requireAdmin(req);
    const db = getAdminDb();

    const [resSnap, catSnap, pvtSnap, menuSnap, promoSnap] = await Promise.all([
      db.collection("reservations").orderBy("createdAt", "desc").limit(50).get(),
      db.collection("catering_inquiries").orderBy("createdAt", "desc").limit(30).get(),
      db.collection("private_dining_inquiries").orderBy("createdAt", "desc").limit(30).get(),
      db.collection("menu_items").get(),
      db.collection("promotions").get(),
    ]);

    const reservations = resSnap.docs.map((d) => d.data());
    const catering = catSnap.docs.map((d) => d.data());
    const privateEvents = pvtSnap.docs.map((d) => d.data());
    const activePromotions = promoSnap.docs.filter((d) => d.data().active !== false).length;

    const pendingReservations = reservations.filter((r) => r.status === "pending").length;
    const confirmedReservations = reservations.filter((r) => r.status === "confirmed").length;
    const pendingCatering = catering.filter((c) => c.status === "pending").length;
    const pendingPrivate = privateEvents.filter((p) => p.status === "pending").length;

    const activity = [
      ...reservations.slice(0, 6).map((r) => ({
        type: "reservation",
        referenceId: r.referenceId,
        title: `${r.name} • ${r.partySize} guests (${r.experience})`,
        status: r.status,
        createdAt: r.createdAt,
      })),
      ...catering.slice(0, 5).map((c) => ({
        type: "catering",
        referenceId: c.referenceId,
        title: `${c.name} • ${c.guestCount} guests (${c.serviceType})`,
        status: c.status,
        createdAt: c.createdAt,
      })),
      ...privateEvents.slice(0, 5).map((p) => ({
        type: "group_dining",
        referenceId: p.referenceId,
        title: `${p.name} • ${p.preferredSpace}`,
        status: p.status,
        createdAt: p.createdAt,
      })),
    ]
      .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
      .slice(0, 10);

    return NextResponse.json({
      stats: {
        totalEnquiries: reservations.length + catering.length + privateEvents.length,
        pendingReservations,
        confirmedReservations,
        cateringCount: catering.length,
        pendingCatering,
        privateDiningCount: privateEvents.length,
        pendingPrivate,
        firestoreMenuItems: menuSnap.size,
        activePromotions,
      },
      activity,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "INTERNAL_ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    if (msg === "FIREBASE_NOT_CONFIGURED") {
      return NextResponse.json({ error: "Firebase Admin is not configured" }, { status: 503 });
    }
    return NextResponse.json({ error: "Failed to load overview" }, { status: 500 });
  }
}

