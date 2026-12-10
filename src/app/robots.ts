import type { MetadataRoute } from "next";
import { restaurantInfo } from "@/data/restaurantInfo";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = restaurantInfo.baseUrl.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/", "/_next/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

