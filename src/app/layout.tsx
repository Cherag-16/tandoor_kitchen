import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "@/styles/globals.css";
import { generateRestaurantSchema } from "@/lib/schema";
import { restaurantInfo } from "@/data/restaurantInfo";
import { BookingProvider } from "@/components/providers/BookingProvider";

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

const baseUrl = restaurantInfo.baseUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "tandùr Kitchen & Bar | Contemporary Clay-Oven Dining in Oakville, ON",
    template: "%s | tandùr Kitchen & Bar Oakville",
  },
  description:
    "Experience tandùr Kitchen & Bar in Oakville, ON. Live charcoal tandoor specialties, stuffed Amritsari kulchas, slow-dum biryanis, craft cocktails, catering & private dining.",
  keywords: [
    "Tandur Kitchen & Bar",
    "Indian restaurant Oakville",
    "Tandoori restaurant Oakville",
    "Amritsari kulcha Oakville",
    "Cocktail bar Oakville",
    "Indian catering Halton Region",
    "Private dining Oakville",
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
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
  },
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    title: "tandùr Kitchen & Bar | Flavours Rooted in Heritage",
    description:
      "Live charcoal tandoor artistry, artisanal stuffed kulchas, slow-dum biryanis, and craft cocktails in Oakville, Ontario.",
    url: baseUrl,
    siteName: restaurantInfo.legalName,
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: `${baseUrl}/assets/branding/og-kitchen.jpg`,
        width: 1200,
        height: 630,
        alt: "tandùr Kitchen & Bar in Oakville, Ontario",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "tandùr Kitchen & Bar | Oakville, Ontario",
    description:
      "Elevated clay-oven dining and botanical cocktail bar. 2501 Third Line Unit # D4, Oakville, ON.",
    images: [`${baseUrl}/assets/branding/og-kitchen.jpg`],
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
        <BookingProvider>{children}</BookingProvider>
      </body>
    </html>
  );
}
