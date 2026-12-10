import crypto from "crypto";
import { NextRequest } from "next/server";
import { getAdminAuth, getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";

// In-memory rate-limit fallback per serverless instance; supplemented by Firestore when available
const memoryBuckets = new Map<string, { count: number; resetAt: number }>();

export function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export async function parseBoundedJson<T>(req: NextRequest, maxBytes = 32_768): Promise<T> {
  const lenHeader = req.headers.get("content-length");
  if (lenHeader && Number(lenHeader) > maxBytes) {
    throw new Error("PAYLOAD_TOO_LARGE");
  }
  const raw = await req.text();
  if (Buffer.byteLength(raw, "utf8") > maxBytes) {
    throw new Error("PAYLOAD_TOO_LARGE");
  }
  return JSON.parse(raw) as T;
}

export function checkMemoryRateLimit(key: string, maxRequests = 8, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = memoryBuckets.get(key);
  if (!entry || now > entry.resetAt) {
    memoryBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}

export async function enforceRateLimit(
  req: NextRequest,
  scope: string,
  maxRequests = 8,
  windowMs = 60_000
): Promise<boolean> {
  const ip = getClientIp(req);
  const ipHash = crypto.createHash("sha256").update(`${scope}:${ip}`).digest("hex").slice(0, 24);

  if (!checkMemoryRateLimit(ipHash, maxRequests, windowMs)) {
    return false;
  }

  if (!isFirebaseAdminConfigured()) return true;

  try {
    const db = getAdminDb();
    const ref = db.collection("rate_limits").doc(ipHash);
    const now = Date.now();
    const allowed = await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      const data = snap.data();
      if (!data || now > (data.resetAt as number)) {
        tx.set(ref, { count: 1, resetAt: now + windowMs, scope });
        return true;
      }
      if ((data.count as number) >= maxRequests) {
        return false;
      }
      tx.update(ref, { count: (data.count as number) + 1 });
      return true;
    });
    return allowed;
  } catch {
    return true;
  }
}

export async function checkAndMarkDuplicateSubmission(
  scope: string,
  fingerprintPayload: unknown
): Promise<string | null> {
  if (!isFirebaseAdminConfigured()) return null;
  const hash = crypto
    .createHash("sha256")
    .update(`${scope}:${JSON.stringify(fingerprintPayload)}`)
    .digest("hex")
    .slice(0, 32);

  const db = getAdminDb();
  const ref = db.collection("submission_dedup").doc(hash);
  const now = Date.now();

  const existingRefId = await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const data = snap.data();
    if (data && now < (data.expiresAt as number)) {
      return (data.referenceId as string) || "DUPLICATE";
    }
    return null;
  });

  if (existingRefId) return existingRefId;
  return null;
}

export async function saveDedupMarker(
  scope: string,
  fingerprintPayload: unknown,
  referenceId: string,
  ttlMs = 120_000
): Promise<void> {
  if (!isFirebaseAdminConfigured()) return;
  const hash = crypto
    .createHash("sha256")
    .update(`${scope}:${JSON.stringify(fingerprintPayload)}`)
    .digest("hex")
    .slice(0, 32);
  await getAdminDb()
    .collection("submission_dedup")
    .doc(hash)
    .set({
      referenceId,
      scope,
      expiresAt: Date.now() + ttlMs,
    });
}

export interface VerifiedAdmin {
  uid: string;
  email: string;
  role: "owner" | "admin" | "staff";
}

export async function requireAdmin(
  req: NextRequest,
  allowedRoles: Array<"owner" | "admin" | "staff"> = ["owner", "admin", "staff"]
): Promise<VerifiedAdmin> {
  if (!isFirebaseAdminConfigured()) {
    throw new Error("FIREBASE_NOT_CONFIGURED");
  }

  const authHeader = req.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new Error("UNAUTHORIZED");
  }
  const token = authHeader.slice(7).trim();
  if (!token) throw new Error("UNAUTHORIZED");

  const decoded = await getAdminAuth().verifyIdToken(token, true);
  const db = getAdminDb();
  const adminSnap = await db.collection("admin_users").doc(decoded.uid).get();

  if (!adminSnap.exists) {
    throw new Error("FORBIDDEN");
  }
  const adminData = adminSnap.data();
  if (!adminData?.active) {
    throw new Error("FORBIDDEN");
  }

  const role = adminData.role as "owner" | "admin" | "staff";
  if (!allowedRoles.includes(role)) {
    throw new Error("FORBIDDEN");
  }

  return {
    uid: decoded.uid,
    email: (decoded.email as string) || (adminData.email as string) || "",
    role,
  };
}

export async function writeAuditLog(entry: {
  actorUid: string;
  actorEmail: string;
  action: string;
  targetCollection: string;
  targetId: string;
  details?: Record<string, unknown>;
}): Promise<void> {
  if (!isFirebaseAdminConfigured()) return;
  try {
    await getAdminDb().collection("audit_logs").add({
      ...entry,
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Failed to write audit log:", err);
  }
}

export function generateReferenceCode(prefix: "RES" | "CAT" | "EVT"): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  const bytes = crypto.randomBytes(5);
  for (let i = 0; i < 5; i++) {
    code += chars[bytes[i] % chars.length];
  }
  return `TND-${prefix}-${code}`;
}
