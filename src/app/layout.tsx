import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "@/styles/globals.css";
import { generateRestaurantSchema } from "@/lib/schema";
import { getCanonicalBaseUrl } from "@/lib/seo";
import { restaurantInfo } from "@/data/restaurantInfo";
import { BookingProvider } from "@/components/providers/BookingProvider";
import { CinematicIntro } from "@/components/hero/CinematicIntro";

const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-wght-normal.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-ext-wght-normal.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-wght-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = localFont({
  src: [
    { path: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2", weight: "300 700", style: "normal" },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF6F0",
  width: "device-width",
  initialScale: 1,
};

const baseUrl = getCanonicalBaseUrl();

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "tandùr Bar & Lounge | Botanical Cocktails & Kitchen in Oakville, ON",
    template: "%s | tandùr Kitchen & Bar Oakville",
  },
  description:
    "Experience tandùr Bar & Lounge and Kitchen in Oakville, ON. Botanical cocktails, spirits, mocktails, live charcoal tandoor dishes, stuffed Amritsari kulchas, catering & group dining.",
  keywords: [
    "Tandur Bar & Lounge",
    "Tandur Kitchen & Bar",
    "Indian restaurant Oakville",
    "Cocktail bar Oakville",
    "Amritsari kulcha Oakville",
    "Indian catering Halton Region",
    "Group dining Oakville",
  ],
  authors: [{ name: restaurantInfo.legalName }],
  creator: restaurantInfo.legalName,
  publisher: restaurantInfo.legalName,
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: {
      ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
        ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
        : {}),
      "geo.region": "CA-ON",
      "geo.placename": "Oakville",
      "geo.position": `${restaurantInfo.geo.latitude};${restaurantInfo.geo.longitude}`,
      ICBM: `${restaurantInfo.geo.latitude}, ${restaurantInfo.geo.longitude}`,
    },
  },
  openGraph: {
    title: "tandùr Kitchen & Bar | Flavours Rooted in Heritage",
    description:
      "Live charcoal tandoor artistry, artisanal stuffed kulchas, slow-dum biryanis, and botanical cocktails in Oakville, Ontario.",
    url: baseUrl,
    siteName: restaurantInfo.legalName,
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: `${baseUrl}/assets/branding/og-bar.jpg`,
        width: 1200,
        height: 630,
        alt: "tandùr Bar & Lounge in Oakville, Ontario",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "tandùr Bar & Lounge | Oakville, Ontario",
    description:
      "Elevated botanical cocktail bar and charcoal clay-oven kitchen. 2501 Third Line Unit # D4, Oakville, ON.",
    images: [`${baseUrl}/assets/branding/og-bar.jpg`],
  },
  icons: {
    icon: "/assets/branding/tandur_logo_badge.png",
    apple: "/assets/branding/tandur_logo_badge.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = generateRestaurantSchema();
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html lang="en-CA" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="antialiased bg-cream-100 text-espresso-900 font-sans selection:bg-terracotta-500 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}', { anonymize_ip: true });`}
            </Script>
          </>
        )}
        <BookingProvider>
          <CinematicIntro />
          {children}
        </BookingProvider>
      </body>
    </html>
  );
}
