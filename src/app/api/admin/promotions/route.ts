import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { promotionWriteSchema } from "@/lib/validations/bookings";
import { parseBoundedJson, requireAdmin, writeAuditLog } from "@/lib/security/serverGuard";
import { defaultPromotions } from "@/data/promotionsData";

export async function GET(req: NextRequest) {
  try {
    await requireAdmin(req);
    const db = getAdminDb();
    const snap = await db.collection("promotions").orderBy("displayOrder", "asc").get();
    if (snap.empty) {
      return NextResponse.json({
        source: "static-seed-available",
        items: defaultPromotions,
      });
    }
    return NextResponse.json({
      source: "firestore",
      items: snap.docs.map((d) => ({ id: d.id, ...d.data() })),
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    if (msg === "FIREBASE_NOT_CONFIGURED") {
      return NextResponse.json({ error: "Firebase not configured" }, { status: 503 });
    }
    return NextResponse.json({ error: "Failed to fetch promotions" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin(req, ["owner", "admin"]);
    const body = await parseBoundedJson<Record<string, unknown>>(req, 550_000);
    const parsed = promotionWriteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const db = getAdminDb();
    const id =
      parsed.data.id ||
      `promo-${parsed.data.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .slice(0, 36)}-${Date.now().toString(36)}`;

    const payload = {
      ...parsed.data,
      id,
      updatedAt: new Date().toISOString(),
    };
    await db.collection("promotions").doc(id).set(payload, { merge: true });

    await writeAuditLog({
      actorUid: admin.uid,
      actorEmail: admin.email,
      action: "promotion_upsert",
      targetCollection: "promotions",
      targetId: id,
      details: {
        title: parsed.data.title,
        section: parsed.data.domain,
        uploadedCustomPhoto: parsed.data.image.startsWith("data:"),
      },
    });

    return NextResponse.json({ ok: true, item: payload }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    if (msg === "FIREBASE_NOT_CONFIGURED") {
      return NextResponse.json({ error: "Firebase not configured" }, { status: 503 });
    }
    return NextResponse.json({ error: "Failed to save promotion" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const admin = await requireAdmin(req, ["owner", "admin"]);
    const body = await parseBoundedJson<Record<string, unknown>>(req, 550_000);
    const id = String(body.id || "").trim();
    if (!id) {
      return NextResponse.json({ error: "Promotion id is required" }, { status: 400 });
    }

    const partialParsed = promotionWriteSchema.partial().safeParse(body);
    if (!partialParsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: partialParsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const db = getAdminDb();
    const ref = db.collection("promotions").doc(id);
    const snap = await ref.get();

    // If an admin edits a default fallback promotion before explicit seeding, seed defaults first or create it
    if (!snap.exists) {
      const seedMatch = defaultPromotions.find((p) => p.id === id);
      if (!seedMatch) {
        return NextResponse.json({ error: "Promotion not found in Firestore" }, { status: 404 });
      }
      await ref.set({ ...seedMatch, updatedAt: new Date().toISOString() });
    }

    const allowedKeys = [
      "title",
      "subtitle",
      "description",
      "badge",
      "domain",
      "offerPrice",
      "scheduleText",
      "scheduleConfig",
      "image",
      "ctaLabel",
      "ctaHref",
      "terms",
      "active",
      "featured",
      "displayOrder",
    ] as const;
    const parsedObj = partialParsed.data as Record<string, unknown>;
    const updates: Record<string, unknown> = {};
    for (const key of allowedKeys) {
      if (body[key] !== undefined && parsedObj[key] !== undefined) {
        updates[key] = parsedObj[key];
      }
    }
    updates.updatedAt = new Date().toISOString();

    await ref.update(updates);

    const auditDetails: Record<string, unknown> = { ...updates };
    if (typeof auditDetails.image === "string" && auditDetails.image.startsWith("data:")) {
      auditDetails.image = "[uploaded-photo]";
    }

    await writeAuditLog({
      actorUid: admin.uid,
      actorEmail: admin.email,
      action: "promotion_update",
      targetCollection: "promotions",
      targetId: id,
      details: auditDetails,
    });

    return NextResponse.json({ ok: true, id, updated: updates });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    if (msg === "FIREBASE_NOT_CONFIGURED") {
      return NextResponse.json({ error: "Firebase not configured" }, { status: 503 });
    }
    return NextResponse.json({ error: "Failed to update promotion" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const admin = await requireAdmin(req, ["owner", "admin"]);
    const id = req.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    const db = getAdminDb();
    await db.collection("promotions").doc(id).delete();

    await writeAuditLog({
      actorUid: admin.uid,
      actorEmail: admin.email,
      action: "promotion_delete",
      targetCollection: "promotions",
      targetId: id,
    });

    return NextResponse.json({ ok: true, id });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    if (msg === "FIREBASE_NOT_CONFIGURED") {
      return NextResponse.json({ error: "Firebase not configured" }, { status: 503 });
    }
    return NextResponse.json({ error: "Failed to delete promotion" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const admin = await requireAdmin(req, ["owner", "admin"]);
    const db = getAdminDb();
    const batch = db.batch();
    const now = new Date().toISOString();

    for (const promo of defaultPromotions) {
      const clean = Object.fromEntries(
        Object.entries({ ...promo, updatedAt: now }).filter(([, v]) => v !== undefined)
      );
      batch.set(db.collection("promotions").doc(promo.id), clean, { merge: true });
    }
    await batch.commit();

    await writeAuditLog({
      actorUid: admin.uid,
      actorEmail: admin.email,
      action: "promotions_seed_defaults",
      targetCollection: "promotions",
      targetId: "all",
      details: { count: defaultPromotions.length },
    });

    return NextResponse.json({ ok: true, seeded: defaultPromotions.length });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    if (msg === "FIREBASE_NOT_CONFIGURED") {
      return NextResponse.json({ error: "Firebase not configured" }, { status: 503 });
    }
    return NextResponse.json({ error: "Failed to seed promotions" }, { status: 500 });
  }
}
