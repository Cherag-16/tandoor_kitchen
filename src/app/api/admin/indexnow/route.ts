import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  enforceRateLimit,
  parseBoundedJson,
  requireAdmin,
  writeAuditLog,
} from "@/lib/security/serverGuard";
import { INDEXNOW_ELIGIBLE_PATHS, submitIndexNowPaths } from "@/lib/indexnow";

const indexNowRequestSchema = z.object({
  paths: z
    .array(z.enum(INDEXNOW_ELIGIBLE_PATHS))
    .min(1)
    .max(INDEXNOW_ELIGIBLE_PATHS.length)
    .optional(),
});

/**
 * Protected staff endpoint to notify Bing/IndexNow after eligible public content updates.
 */
export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin(req, ["owner", "admin"]);

    const allowed = await enforceRateLimit(req, "admin_indexnow", 10, 60_000);
    if (!allowed) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    let requestedPaths: readonly string[] | undefined;
    const rawLength = req.headers.get("content-length");
    if (rawLength && Number(rawLength) > 0) {
      const parsedBody = await parseBoundedJson<unknown>(req, 4096);
      const parsed = indexNowRequestSchema.safeParse(parsedBody);
      if (!parsed.success) {
        return NextResponse.json(
          { error: "Invalid path selection", details: parsed.error.flatten() },
          { status: 400 }
        );
      }
      requestedPaths = parsed.data.paths;
    }

    const result = await submitIndexNowPaths(requestedPaths);

    await writeAuditLog({
      actorUid: admin.uid,
      actorEmail: admin.email,
      action: "indexnow_submit",
      targetCollection: "seo",
      targetId: "indexnow",
      details: {
        submitted: result.submitted,
        statusCode: result.statusCode ?? null,
        urlCount: result.urls.length,
      },
    });

    if (!result.submitted) {
      return NextResponse.json(result, { status: result.statusCode || 503 });
    }

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "INTERNAL_ERROR";
    if (msg === "PAYLOAD_TOO_LARGE") {
      return NextResponse.json({ error: "Request body too large" }, { status: 413 });
    }
    if (msg === "UNAUTHORIZED") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (msg === "FORBIDDEN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    if (msg === "FIREBASE_NOT_CONFIGURED") {
      return NextResponse.json({ error: "Firebase Admin is not configured" }, { status: 503 });
    }
    return NextResponse.json({ error: "Failed to submit IndexNow ping" }, { status: 500 });
  }
}
