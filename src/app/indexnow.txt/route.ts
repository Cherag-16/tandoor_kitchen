import { NextResponse } from "next/server";

/**
 * Serves the IndexNow site ownership key when INDEXNOW_KEY is configured in environment variables.
 * Never exposes a fallback placeholder when unconfigured.
 */
export async function GET() {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key) {
    return new NextResponse("IndexNow key not configured", { status: 404 });
  }

  return new NextResponse(key, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
