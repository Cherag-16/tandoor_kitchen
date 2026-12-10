import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { generateBarPageSchema, generateBreadcrumbSchema } from "@/lib/schema";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BarHero } from "@/components/bar/BarHero";
import { BarAtmosphereSection } from "@/components/bar/BarAtmosphereSection";
import { BarCinematicSequence } from "@/components/bar/BarCinematicSequence";
import { BarDrinkShowcase } from "@/components/bar/BarDrinkShowcase";
import { BarReservationCTA } from "@/components/bar/BarReservationCTA";

export const metadata = buildPageMetadata({
  title: "Craft Bar & Lounge | Botanical Cocktails, Spirits & Lounge in Oakville",
  description:
    "Step inside Tandùr Craft Bar & Lounge in Oakville, Ontario. Warm timber & Edison bulb atmosphere, saffron-cardamom cocktails, zero-proof botanical mocktails, spirits, wine, draught beer & bar bites.",
  path: "/bar",
  ogVariant: "bar",
  keywords: [
    "Tandur Craft Bar & Lounge",
    "Cocktail lounge Oakville",
    "Indian craft cocktails Oakville",
    "Whisky bar Oakville",
  ],
});

export default function BarPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Craft Bar & Lounge", path: "/bar" },
  ]);
  const barSchema = generateBarPageSchema();

  return (
    <div className="min-h-screen bg-bar-obsidian text-bar-parchment flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(barSchema) }}
      />
      <Navbar />

      <main className="flex-1">
        <BarHero />
        <BarAtmosphereSection />
        <BarCinematicSequence />
        <BarDrinkShowcase />
        <BarReservationCTA />
      </main>

      <Footer theme="bar" />
    </div>
  );
}
