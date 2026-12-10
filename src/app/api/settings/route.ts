import { NextResponse } from "next/server";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { restaurantInfo } from "@/data/restaurantInfo";

export async function GET() {
  const defaults = {
    phoneFormatted: restaurantInfo.phoneFormatted,
    email: restaurantInfo.email,
    cateringEmail: restaurantInfo.cateringEmail,
    hoursDisplay: "Daily: 12:00 PM – 10:00 PM",
    reservationsPaused: false,
    maxOnlinePartySize: 12,
    noticeBanner: "",
  };

  if (!isFirebaseAdminConfigured()) {
    return NextResponse.json({ source: "default", settings: defaults });
  }

  try {
    const snap = await getAdminDb().collection("restaurant_settings").doc("public").get();
    if (!snap.exists) {
      return NextResponse.json({ source: "default", settings: defaults });
    }
    return NextResponse.json({
      source: "firestore",
      settings: { ...defaults, ...snap.data() },
    });
  } catch {
    return NextResponse.json({ source: "default", settings: defaults });
  }
}

