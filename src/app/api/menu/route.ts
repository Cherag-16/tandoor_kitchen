import { NextRequest, NextResponse } from "next/server";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { allMenuItems, barCategories, kitchenCategories, MenuItem } from "@/data/menuData";

export async function GET(req: NextRequest) {
  const domain = req.nextUrl.searchParams.get("domain"); // "kitchen" | "bar" | null

  try {
    if (isFirebaseAdminConfigured()) {
      const db = getAdminDb();
      const snap = await db.collection("menu_items").orderBy("displayOrder", "asc").get();
      if (!snap.empty) {
        const staticById = new Map(allMenuItems.map((item) => [item.id, item]));
        const items = snap.docs
          .map((d) => {
            const raw = d.data() as Omit<MenuItem, "id">;
            const staticMatch = staticById.get(d.id);
            return {
              id: d.id,
              ...raw,
              image: raw.image || staticMatch?.image,
              variants:
                Array.isArray(raw.variants) && raw.variants.length > 0
                  ? raw.variants
                  : staticMatch?.variants,
            };
          })
          .filter(
            (item) =>
              item.available !== false &&
              (domain !== "kitchen" && domain !== "bar" ? true : item.domain === domain)
          );

        const catSnap = await db
          .collection("menu_categories")
          .orderBy("displayOrder", "asc")
          .get();
        const categories = catSnap.empty
          ? [...kitchenCategories, ...barCategories]
          : catSnap.docs.map((c) => c.data()).filter((c) => c.active !== false);

        return NextResponse.json({
          source: "firestore",
          items,
          categories: domain ? categories.filter((c) => c.domain === domain) : categories,
        });
      }
    }
  } catch (err) {
    console.warn("GET /api/menu Firestore fallback:", err);
  }

  const fallbackItems =
    domain === "kitchen" || domain === "bar"
      ? allMenuItems.filter((i) => i.domain === domain && i.available !== false)
      : allMenuItems.filter((i) => i.available !== false);

  const fallbackCategories =
    domain === "kitchen"
      ? kitchenCategories
      : domain === "bar"
      ? barCategories
      : [...kitchenCategories, ...barCategories];

  return NextResponse.json({
    source: "verified-static",
    items: fallbackItems,
    categories: fallbackCategories,
  });
}

