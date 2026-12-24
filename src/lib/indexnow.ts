import { getCanonicalBaseUrl } from "@/lib/seo";

/**
 * Public indexable paths eligible for IndexNow submission.
 * Private, admin, redirect, and API routes are strictly excluded.
 */
export const INDEXNOW_ELIGIBLE_PATHS = [
  "/",
  "/kitchen",
  "/menu",
  "/bar/menu",
  "/catering",
  "/promotions",
  "/group-dining",
  "/order-online",
  "/contact",
  "/privacy-policy",
  "/terms",
] as const;

export type IndexNowEligiblePath = (typeof INDEXNOW_ELIGIBLE_PATHS)[number];

export interface IndexNowSubmissionResult {
  submitted: boolean;
  statusCode?: number;
  urls: string[];
  error?: string;
}

/**
 * Submits verified public canonical URLs to IndexNow (Bing / Yandex) when INDEXNOW_KEY is set.
 */
export async function submitIndexNowPaths(
  paths: readonly string[] = INDEXNOW_ELIGIBLE_PATHS
): Promise<IndexNowSubmissionResult> {
  const key = process.env.INDEXNOW_KEY?.trim();
  const baseUrl = getCanonicalBaseUrl();
  const host = new URL(baseUrl).host;

  const eligibleSet = new Set<string>(INDEXNOW_ELIGIBLE_PATHS);
  const filteredPaths = paths.filter((p) => eligibleSet.has(p));
  const urls = filteredPaths.map((p) => (p === "/" ? `${baseUrl}/` : `${baseUrl}${p}`));

  if (!key) {
    return {
      submitted: false,
      urls,
      error: "INDEXNOW_KEY is not configured in environment variables.",
    };
  }

  if (urls.length === 0) {
    return {
      submitted: false,
      urls: [],
      error: "No eligible public URLs provided.",
    };
  }

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key,
        keyLocation: `${baseUrl}/indexnow.txt`,
        urlList: urls,
      }),
    });

    if (!res.ok) {
      return {
        submitted: false,
        statusCode: res.status,
        urls,
        error: `IndexNow endpoint returned HTTP ${res.status}`,
      };
    }

    return {
      submitted: true,
      statusCode: res.status,
      urls,
    };
  } catch (err) {
    return {
      submitted: false,
      urls,
      error: err instanceof Error ? err.message : "Network error notifying IndexNow",
    };
  }
}
