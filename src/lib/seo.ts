import type { Metadata } from "next";
import { restaurantInfo } from "@/data/restaurantInfo";

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  ogVariant?: "kitchen" | "bar";
  noindex?: boolean;
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogVariant = "kitchen",
  noindex = false,
  keywords = [],
}: PageMetaOptions): Metadata {
  const baseUrl = restaurantInfo.baseUrl.replace(/\/$/, "");
  const cleanPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${baseUrl}${cleanPath || "/"}`;
  const ogImage =
    ogVariant === "bar"
      ? `${baseUrl}/assets/branding/og-bar.jpg`
      : `${baseUrl}/assets/branding/og-kitchen.jpg`;

  return {
    title,
    description,
    keywords: [
      "Tandur Kitchen & Bar",
      "Indian restaurant Oakville",
      "Tandoori restaurant Oakville",
      "Amritsari kulcha Oakville",
      "Cocktail bar Oakville",
      "Indian catering Oakville Halton",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: restaurantInfo.legalName,
      locale: "en_CA",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

