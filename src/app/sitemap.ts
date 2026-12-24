import type { MetadataRoute } from "next";
import { getCanonicalBaseUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getCanonicalBaseUrl();
  const now = new Date();

  const routes = [
    { path: "", changeFrequency: "weekly" as const, priority: 1.0 },
    { path: "/kitchen", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/menu", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/bar/menu", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/catering", changeFrequency: "monthly" as const, priority: 0.85 },
    { path: "/promotions", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/group-dining", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/order-online", changeFrequency: "monthly" as const, priority: 0.6 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.75 },
    { path: "/privacy-policy", changeFrequency: "yearly" as const, priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly" as const, priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path || "/"}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
