import { NextResponse } from "next/server";
import { getPublicPromotions } from "@/lib/promotions";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await getPublicPromotions();
    return NextResponse.json(result);
  } catch (err) {
    console.error("GET /api/promotions error:", err);
    return NextResponse.json({ error: "Failed to load promotions" }, { status: 500 });
  }
}
