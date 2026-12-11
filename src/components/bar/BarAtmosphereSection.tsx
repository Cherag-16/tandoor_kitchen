"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { imageBlurData } from "@/data/imageBlurData";

interface AtmosphereFrame {
  id: string;
  scene: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  aspectClass: string;
}

const ATMOSPHERE_FRAMES: AtmosphereFrame[] = [
  {
    id: "edison-canopy",
    scene: "01 • Overhead Glow",
    title: "Slatted Timber & Hanging Edison Bulbs",
    caption:
      "Rows of warm suspended filament bulbs cast an intimate amber glow beneath the dark wood-slat ceiling.",
    image: "/assets/bar/tandur-bar-lights.webp",
    alt: "Warm Edison filament bulbs suspended beneath the dark slatted wood ceiling at Tandùr Craft Bar",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "illuminated-shelves",
    scene: "02 • Behind the Bar",
    title: "Handcrafted Beneath Glowing Shelves",
    caption:
      "Our bartender crafts cocktails and classic spirit pours beneath illuminated timber shelves stocked with single malts, botanicals, and the warm -BAR- neon glow.",
    image: "/assets/bar/tandur-bartender.webp",
    alt: "Tandùr Craft Bar bartender preparing a cocktail in front of illuminated liquor shelves and the -BAR- glow",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "counter-seating",
    scene: "03 • Counter & Seating",
    title: "The Illuminated Counter & Lounge",
    caption:
      "A sleek L-shaped counter outlined in warm LED light anchors draught pours and woven-cane lounge tables.",
    image: "/assets/bar/tandur-bar-counter.webp",
    alt: "Illuminated Tandùr Bar counter with neon -BAR- sign, Draft Beer tap glow, gold light strip, and lounge tables",
    aspectClass: "aspect-[16/10]",
  },
];

export const BarAtmosphereSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const parallaxSlow = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);
  const parallaxFast = useTransform(scrollYProgress, [0, 1], ["-3%", "5%"]);

  return (
    <section
      id="inside-the-bar"
      ref={sectionRef}
      className="relative py-16 sm:py-24 bg-bar-espresso text-bar-parchment border-t border-bar-brass/20 overflow-hidden"
    >
      <div className="absolute inset-0 bar-ambiance-pattern opacity-80 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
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

        {/* Architectural Walkthrough Grid using CSS scroll-driven view() progression + parallax */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Hero Detail: Illuminated Shelves & Chef Emblem */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: parallaxSlow }}
            className="lg:col-span-6 bar-scroll-panel rounded-3xl overflow-hidden bg-bar-obsidian border border-bar-brass/25 shadow-2xl group"
          >
            <div className={`relative w-full ${ATMOSPHERE_FRAMES[1].aspectClass} overflow-hidden`}>
              <Image
                src={ATMOSPHERE_FRAMES[1].image}
                alt={ATMOSPHERE_FRAMES[1].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                placeholder={imageBlurData[ATMOSPHERE_FRAMES[1].image] ? "blur" : "empty"}
                blurDataURL={imageBlurData[ATMOSPHERE_FRAMES[1].image]}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bar-obsidian via-bar-obsidian/15 to-transparent" />
            </div>

            <div className="p-6 sm:p-8 border-t border-bar-brass/20">
              <span className="text-[10px] uppercase tracking-widestPlus text-bar-amber font-semibold block mb-1.5">
                {ATMOSPHERE_FRAMES[1].scene}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-bar-parchment mb-2">
                {ATMOSPHERE_FRAMES[1].title}
              </h3>
              <p className="text-xs sm:text-sm text-bar-muted font-light leading-relaxed">
                {ATMOSPHERE_FRAMES[1].caption}
              </p>
            </div>
          </motion.div>

          {/* Right Stacked Pair: Timber Lights + Counter & Seating */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: parallaxFast }}
            className="lg:col-span-6 space-y-6 lg:space-y-8"
          >
            {[ATMOSPHERE_FRAMES[0], ATMOSPHERE_FRAMES[2]].map((item) => (
              <article
                key={item.id}
                className="bar-scroll-panel rounded-3xl overflow-hidden bg-bar-mahogany border border-bar-brass/25 shadow-xl group"
              >
                <div className={`relative w-full ${item.aspectClass} overflow-hidden`}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    placeholder={imageBlurData[item.image] ? "blur" : "empty"}
                    blurDataURL={imageBlurData[item.image]}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bar-obsidian/90 via-bar-obsidian/20 to-transparent" />
                </div>

                <div className="p-5 sm:p-6 border-t border-bar-brass/15">
                  <span className="text-[10px] uppercase tracking-widestPlus text-bar-amber font-semibold block mb-1">
                    {item.scene}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-bar-parchment mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-bar-muted font-light leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

