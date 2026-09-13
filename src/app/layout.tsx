import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import { generateRestaurantSchema } from "@/lib/schema";
import { restaurantInfo } from "@/data/restaurantInfo";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF6F0",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tandurkitchen.ca"),
  title: {
    default: "tandùr Kitchen & Bar | Contemporary Clay-Oven Dining in Oakville, Ontario",
    template: "%s | tandùr Kitchen & Bar Oakville",
  },
  description:
    "Experience tandùr Kitchen & Bar in Oakville, ON. Authentic 900°F live charcoal tandoor oven craft, stuffed Amritsari kulchas, smoky tikkas, slow-braised curries, and botanical cocktails.",
  keywords: [
    "Tandur Kitchen",
    "Tandur Kitchen & Bar",
    "Indian restaurant Oakville",
    "best Indian restaurant Oakville",
    "tandoori restaurant Ontario",
    "Amritsari kulcha Oakville",
    "Halton Region Indian food",
    "cocktail bar Oakville",
    "contemporary Indian dining Canada",
  ],
  authors: [{ name: "tandùr Kitchen & Bar" }],
  creator: "tandùr Kitchen & Bar",
  publisher: "tandùr Kitchen & Bar",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "https://tandurkitchen.ca",
  },
  openGraph: {
    title: "tandùr Kitchen & Bar | Flavours Rooted in Heritage",
    description:
      "Live charcoal tandoor artistry, artisanal stuffed kulchas, slow-dum biryanis, and craft cocktails in Oakville, Canada.",
    url: "https://tandurkitchen.ca",
    siteName: "tandùr Kitchen & Bar",
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: "/assets/branding/tandur_logo_square.jpg",
        width: 1200,
        height: 630,
        alt: "tandùr Kitchen & Bar Oakville",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "tandùr Kitchen & Bar | Oakville, Ontario",
    description:
      "Elevated clay-oven dining and botanical cocktail bar. 2501 Third Line Unit # D4, Oakville, ON.",
    images: ["/assets/branding/tandur_logo_square.jpg"],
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

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="antialiased bg-cream-100 text-espresso-900 font-sans selection:bg-terracotta-500 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
