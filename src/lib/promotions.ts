import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { defaultPromotions, PromotionItem } from "@/data/promotionsData";

export async function getPublicPromotions(): Promise<{
  source: "firestore" | "static-fallback";
  promotions: PromotionItem[];
}> {
  if (!isFirebaseAdminConfigured()) {
    return {
      source: "static-fallback",
      promotions: defaultPromotions.filter((p) => p.active),
    };
  }

  try {
    const db = getAdminDb();
    const snap = await db.collection("promotions").orderBy("displayOrder", "asc").get();
    if (snap.empty) {
      return {
        source: "static-fallback",
        promotions: defaultPromotions.filter((p) => p.active),
      };
    }

    const items = snap.docs
      .map((doc) => ({ id: doc.id, ...(doc.data() as Omit<PromotionItem, "id">) }))
      .filter((item) => item.active !== false);

    return {
      source: "firestore",
      promotions: items,
    };
  } catch (err) {
    console.error("Failed to fetch public promotions, using defaults:", err);
    return {
      source: "static-fallback",
      promotions: defaultPromotions.filter((p) => p.active),
    };
  }
}
