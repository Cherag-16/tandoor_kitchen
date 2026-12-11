import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { menuItemWriteSchema } from "@/lib/validations/bookings";
import { parseBoundedJson, requireAdmin, writeAuditLog } from "@/lib/security/serverGuard";
import { allMenuItems, barCategories, kitchenCategories } from "@/data/menuData";

export async function GET(req: NextRequest) {
  try {
    await requireAdmin(req);
    const db = getAdminDb();
    const snap = await db.collection("menu_items").orderBy("displayOrder", "asc").get();
    if (snap.empty) {
      return NextResponse.json({ source: "static-seed-available", items: allMenuItems });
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
    return NextResponse.json({ error: "Failed to fetch menu items" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin(req, ["owner", "admin"]);
    const body = await parseBoundedJson<Record<string, unknown>>(req, 16_384);
    const parsed = menuItemWriteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const db = getAdminDb();
    const id =
      parsed.data.id ||
      `${parsed.data.category}-${parsed.data.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .slice(0, 40)}-${Date.now().toString(36)}`;

    const payload = {
      ...parsed.data,
      id,
      updatedAt: new Date().toISOString(),
    };
    await db.collection("menu_items").doc(id).set(payload, { merge: true });

    await writeAuditLog({
      actorUid: admin.uid,
      actorEmail: admin.email,
      action: "menu_item_upsert",
      targetCollection: "menu_items",
      targetId: id,
      details: { name: parsed.data.name, price: parsed.data.price },
    });

    return NextResponse.json({ ok: true, item: payload }, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return NextResponse.json({ error: "Failed to save menu item" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const admin = await requireAdmin(req, ["owner", "admin"]);
    const body = await parseBoundedJson<Record<string, unknown>>(req, 16_384);
    const id = String(body.id || "");
    if (!id) {
      return NextResponse.json({ error: "Menu item id is required" }, { status: 400 });
    }

    const db = getAdminDb();
    const ref = db.collection("menu_items").doc(id);
    const snap = await ref.get();
    if (!snap.exists) {
      return NextResponse.json({ error: "Menu item not found in Firestore" }, { status: 404 });
    }

    const allowedFields: Record<string, unknown> = {};
    for (const k of ["name", "description", "price", "available", "featured", "category", "subcategory", "displayOrder", "image", "tags"]) {
      if (body[k] !== undefined) allowedFields[k] = body[k];
    }
    allowedFields.updatedAt = new Date().toISOString();

    await ref.update(allowedFields);
    await writeAuditLog({
      actorUid: admin.uid,
      actorEmail: admin.email,
      action: "menu_item_update",
      targetCollection: "menu_items",
      targetId: id,
      details: allowedFields,
    });

    return NextResponse.json({ ok: true, id, updated: allowedFields });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return NextResponse.json({ error: "Failed to update menu item" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const admin = await requireAdmin(req, ["owner", "admin"]);
    const id = req.nextUrl.searchParams.get("id");
    if (!id) return NextResponse.json({ error: "id is required" }, { status: 400 });

    const db = getAdminDb();
    await db.collection("menu_items").doc(id).delete();

    await writeAuditLog({
      actorUid: admin.uid,
      actorEmail: admin.email,
      action: "menu_item_delete",
      targetCollection: "menu_items",
      targetId: id,
    });

    return NextResponse.json({ ok: true, id });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return NextResponse.json({ error: "Failed to delete menu item" }, { status: 500 });
  }
}

// PUT seeds verified static menu items & categories into Firestore
export async function PUT(req: NextRequest) {
  try {
    const admin = await requireAdmin(req, ["owner", "admin"]);
    const db = getAdminDb();
    const batch = db.batch();

    for (const cat of [...kitchenCategories, ...barCategories]) {
      batch.set(db.collection("menu_categories").doc(cat.id), { ...cat, active: true });
    }
    const deprecatedStaticIds = [
      "bite-majestic-wings",
      "bite-jalapeno-poppers",
      "bite-fried-pickle",
    ];
    for (const oldId of deprecatedStaticIds) {
      batch.delete(db.collection("menu_items").doc(oldId));
    }
    for (const item of allMenuItems) {
      const cleanItem = Object.fromEntries(
        Object.entries(item).filter(([, value]) => value !== undefined)
      );
      batch.set(db.collection("menu_items").doc(item.id), cleanItem);
    }
    await batch.commit();

    await writeAuditLog({
      actorUid: admin.uid,
      actorEmail: admin.email,
      action: "menu_seed_verified_catalog",
      targetCollection: "menu_items",
      targetId: "all",
      details: { count: allMenuItems.length },
    });

    return NextResponse.json({ ok: true, seeded: allMenuItems.length });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "ERROR";
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return NextResponse.json({ error: "Failed to seed Firestore menu" }, { status: 500 });
  }
}

