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
    scene: "01 • Overhead Glow",
    title: "Warm Canopy & Shelves",
    caption:
      "Suspended filament bulbs reflect across backlit liquor shelving and the glowing -BAR- sign.",
    image: "/assets/bar/tandur-bar-lights.webp",
    alt: "Warm amber lighting, suspended glassware rack, backlit shelves, and -BAR- glow inside Tandùr Craft Bar",
  },
  {
    id: "illuminated-shelves",
    scene: "02 • Behind the Bar",
    title: "Crafted Beneath the Shelves",
    caption:
      "Cocktails and classic pours built beneath illuminated shelving stocked with single malts and botanicals.",
    image: "/assets/bar/tandur-bartender.webp",
    alt: "Tandùr Craft Bar bartender preparing a cocktail in front of illuminated liquor shelves and the -BAR- glow",
  },
  {
    id: "counter-seating",
    scene: "03 • Counter & Seating",
    title: "The Illuminated Counter & Lounge",
    caption:
      "A sleek L-shaped counter outlined in golden LED light frames the bar and evening lounge seating.",
    image: "/assets/bar/tandur-bar-counter.webp",
    alt: "Tandùr Bar L-counter with golden LED trim, neon -BAR- sign, Edison ceiling, and illuminated bottle shelves",
  },
  {
    id: "full-bar-stage",
    scene: "04 • Full Bar Stage",
    title: "Shaking Beneath the Amber Canopy",
    caption:
      "Four illuminated rows of global spirits set the backdrop as bespoke cocktails pour onto the counter.",
    image: "/assets/bar/tandur-bar-crest-shelves.webp",
    alt: "Bartender mixing cocktails beneath four backlit spirit tiers and -BAR- glow with cocktails served on the counter",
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
            Scene 02 • Inside the Atmosphere
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-bar-parchment font-normal leading-tight mb-4">
            AN ATMOSPHERE WORTH{" "}
            <span className="text-bar-amber italic font-light">STAYING FOR.</span>
          </h2>
          <p className="text-sm sm:text-base text-bar-muted font-light leading-relaxed">
            Every corner of the Tandùr lounge is shaped by warm wood tones, focused golden light, and unhurried evening hospitality in Oakville.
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

