"use client";

import React from "react";
import Image from "next/image";
import { imageBlurData } from "@/data/imageBlurData";

interface AtmosphereFrame {
  id: string;
  scene: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

const ATMOSPHERE_FRAMES: AtmosphereFrame[] = [
  {
    id: "edison-canopy",
    scene: "Overhead Glow",
    title: "Warm Edison Canopy",
    caption:
      "Suspended filament bulbs cast a warm amber glow above the timber ceiling and frosted -BAR- sign.",
    image: "/assets/bar/tandur-bar-lights.webp",
    alt: "Warm amber lighting, suspended glassware rack, and -BAR- glow inside Tandùr Bar & Kitchen",
  },
  {
    id: "behind-the-bar",
    scene: "Behind the Bar",
    title: "Built Behind the Bar",
    caption:
      "Cocktails and classic pours built to order beneath curated rows of single malts and botanicals.",
    image: "/assets/bar/tandur-bartender.webp",
    alt: "Tandùr Bar & Kitchen bartender preparing a cocktail in front of the glowing -BAR- sign",
  },
  {
    id: "amber-counter",
    scene: "Amber Bar Counter",
    title: "The Marble Counter & Bar",
    caption:
      "A sleek L-shaped counter outlined in golden LED light anchors the evening bar experience.",
    image: "/assets/bar/tandur-bar-counter.webp",
    alt: "Tandùr Bar L-counter with golden LED trim, neon -BAR- sign, and Edison wood ceiling",
  },
  {
    id: "full-bar-stage",
    scene: "Full Bar Stage",
    title: "Shaking Beneath the Amber Canopy",
    caption:
      "Curated rows of global spirits set the backdrop as bespoke cocktails pour onto the counter.",
    image: "/assets/bar/tandur-bar-crest-shelves.webp",
    alt: "Bartender mixing cocktails beneath stocked spirit tiers and -BAR- glow with cocktails served on the counter",
  },
];

export const BarAtmosphereSection: React.FC = () => {
  return (
    <section
      id="inside-the-bar"
      className="relative py-10 sm:py-14 bg-bar-espresso text-bar-parchment border-t border-bar-brass/20 overflow-hidden"
    >
      <div className="absolute inset-0 bar-ambiance-pattern opacity-80 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-8 sm:mb-10">
          <span className="inline-block text-[11px] uppercase tracking-widestPlus text-bar-amber font-semibold mb-3">
            Inside the Atmosphere
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-bar-parchment font-normal leading-tight mb-4">
            AN ATMOSPHERE WORTH{" "}
            <span className="text-bar-amber italic font-light">STAYING FOR.</span>
          </h2>
          <p className="text-sm sm:text-base text-bar-muted font-light leading-relaxed">
            Every corner of Tandùr Bar &amp; Kitchen is shaped by warm wood tones, focused golden light, and unhurried evening hospitality in Oakville.
          </p>
        </div>

        {/* Full-Frame Portrait Architectural Grid (Native Aspect Ratio, High Quality, Zero Zoom) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {ATMOSPHERE_FRAMES.map((item) => (
            <article
              key={item.id}
              className="rounded-3xl overflow-hidden bg-bar-obsidian border border-bar-brass/25 shadow-xl flex flex-col"
            >
              <div className="relative w-full aspect-[2/3] bg-bar-obsidian overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  quality={95}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 310px"
                  placeholder={imageBlurData[item.image] ? "blur" : "empty"}
                  blurDataURL={imageBlurData[item.image]}
                  className="object-contain"
                />
              </div>

              <div className="p-5 border-t border-bar-brass/15 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widestPlus text-bar-amber font-semibold block mb-1">
                    {item.scene}
                  </span>
                  <h3 className="font-serif text-xl text-bar-parchment mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-bar-muted font-light leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

