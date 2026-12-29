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

export function getCanonicalBaseUrl(): string {
  const raw = restaurantInfo.baseUrl.trim();
  const normalized = raw.startsWith("http://") || raw.startsWith("https://") ? raw : `https://${raw}`;
  return normalized.replace(/\/$/, "");
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogVariant = "kitchen",
  noindex = false,
  keywords = [],
}: PageMetaOptions): Metadata {
  const baseUrl = getCanonicalBaseUrl();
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
      "Tandur Bar & Kitchen",
      "Indian restaurant Oakville",
      "Tandoori restaurant Oakville",
      "Amritsari kulcha Oakville",
      "Cocktail bar Oakville",
      "Indian catering Oakville Halton",
      "Indian food Third Line Oakville",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noindex
      ? {
          index: false,
          follow: false,
          nocache: true,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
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

