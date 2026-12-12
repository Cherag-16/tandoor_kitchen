import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Wine } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { generateBarMenuSchema, generateBreadcrumbSchema } from "@/lib/schema";
import { imageBlurData } from "@/data/imageBlurData";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BarMenuExperience } from "@/components/menu/BarMenuExperience";

export const metadata = buildPageMetadata({
  title: "Bar & Spirits Menu | Craft Cocktails, Mocktails, Wine & Whisky",
  description:
    "Explore the complete Tandùr Craft Bar & Lounge menu in Oakville: saffron & cardamom cocktails, zero-proof botanical mocktails, bar bites, draught beer, wine, and fine spirits.",
  path: "/bar/menu",
  ogVariant: "bar",
  keywords: [
    "Tandur Bar Menu",
    "Craft cocktail menu Oakville",
    "Zero-proof mocktails Oakville",
    "Single malt whisky Oakville",
  ],
});

export default function BarMenuPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Craft Bar & Lounge", path: "/bar" },
    { name: "Bar Menu", path: "/bar/menu" },
  ]);
  const barMenuSchema = generateBarMenuSchema();

  return (
    <div className="min-h-screen bg-bar-obsidian text-bar-parchment flex flex-col bar-ambiance-pattern">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(barMenuSchema) }}
      />
      <Navbar />

      {/* Atmospheric Bar Header anchored in real illuminated shelving */}
      <div className="relative pt-24 sm:pt-28 pb-8 border-b border-bar-brass/20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <Image
            src="/assets/bar/tandur-bar-crest-shelves.webp"
            alt=""
            fill
            sizes="100vw"
            placeholder={imageBlurData["/assets/bar/tandur-bar-crest-shelves.webp"] ? "blur" : "empty"}
            blurDataURL={imageBlurData["/assets/bar/tandur-bar-crest-shelves.webp"]}
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bar-obsidian/90 via-bar-obsidian/80 to-bar-obsidian" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-5">
            <Link
              href="/bar"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-bar-muted hover:text-bar-amber transition-colors font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-bar-amber" />
              Back to Craft Bar Lounge
            </Link>
          </div>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widestPlus text-bar-amber font-semibold mb-2">
              <Wine className="w-3.5 h-3.5" />
              Botanical Mixology &amp; Spirits List
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-bar-parchment font-normal leading-tight mb-3">
              Craft Bar &amp; Lounge Menu
            </h1>
            <p className="text-sm sm:text-base text-bar-muted font-light leading-relaxed">
              House-infused botanical cocktails, zero-proof spice refreshers, crisp bar bites, fine whiskies, wines, and draught pours. Strictly curated from our bar program.
            </p>
          </div>
        </div>
      </div>

      <main className="flex-1 pt-6 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <BarMenuExperience />
      </main>

      <Footer theme="bar" />
    </div>
  );
}
