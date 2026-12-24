import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/lib/schema";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BarHero } from "@/components/bar/BarHero";
import { BarVideoSection } from "@/components/bar/BarVideoSection";
import { BarAtmosphereSection } from "@/components/bar/BarAtmosphereSection";
import { BarCinematicSequence } from "@/components/bar/BarCinematicSequence";
import { BarDrinkShowcase } from "@/components/bar/BarDrinkShowcase";
import { BarReservationCTA } from "@/components/bar/BarReservationCTA";

export const metadata = buildPageMetadata({
  title: "tandùr Bar & Lounge | Botanical Cocktails, Spirits & Lounge in Oakville",
  description:
    "Step inside Tandùr Bar & Lounge in Oakville, Ontario. Warm timber & Edison bulb atmosphere, saffron-cardamom cocktails, zero-proof botanical mocktails, spirits, wine, draught beer & bar bites.",
  path: "/",
  ogVariant: "bar",
  keywords: [
    "Tandur Bar & Lounge",
    "Cocktail lounge Oakville",
    "Indian cocktails Oakville",
    "Whisky bar Oakville",
  ],
});

export default function HomePage() {
  const breadcrumb = generateBreadcrumbSchema([{ name: "Bar & Lounge", path: "/" }]);
  const webPageSchema = generateWebPageSchema({
    name: "tandùr Bar & Lounge | Botanical Cocktails & Lounge in Oakville",
    description:
      "Evening cocktails, zero-proof botanical infusions, single malts, wine, draught beer, and bar bites at 2501 Third Line Unit # D4 in Oakville, Ontario.",
    path: "/",
    aboutId: "lounge",
  });

  return (
    <div className="min-h-screen bg-bar-obsidian text-bar-parchment flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Navbar />

      <main className="flex-1">
        <BarHero />
        <BarVideoSection />
        <BarAtmosphereSection />
        <BarCinematicSequence />
        <BarDrinkShowcase />
        <BarReservationCTA />
      </main>

      <Footer theme="bar" />
    </div>
  );
}
