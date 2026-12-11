"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles, Wine } from "lucide-react";
import { barMenuItems } from "@/data/menuData";
import { imageBlurData } from "@/data/imageBlurData";

export const BarCinematicSequence: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const cocktailCount = barMenuItems.filter((i) => i.category === "cocktails").length;
  const mocktailCount = barMenuItems.filter((i) => i.category === "mocktails").length;
  const spiritCount = barMenuItems.filter((i) => i.category === "spirits").length;
  const beerWineCount = barMenuItems.filter((i) => i.category === "beer-wine").length;

  return (
    <section className="relative py-16 sm:py-24 bg-bar-obsidian text-bar-parchment border-t border-bar-brass/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widestPlus text-bar-amber font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Scene 03 • The Art of the Bar
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-bar-parchment font-normal leading-tight">
                CRAFTED FOR{" "}
                <span className="text-bar-amber italic font-light">THE MOMENT.</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-bar-muted font-light leading-relaxed">
              From house saffron and cardamom infusions to classic spirits, chilled draught pints, and zero-proof botanical refreshers, every glass at Tandùr is built to complement the evening table.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-bar-brass/20">
              <div>
                <p className="font-serif text-2xl text-bar-amber">{cocktailCount}</p>
                <p className="text-xs text-bar-muted uppercase tracking-wider mt-0.5">
                  Signature Cocktails
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-bar-amber">{mocktailCount}</p>
                <p className="text-xs text-bar-muted uppercase tracking-wider mt-0.5">
                  Zero-Proof Mocktails
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-bar-amber">{spiritCount}</p>
                <p className="text-xs text-bar-muted uppercase tracking-wider mt-0.5">
                  Spirits &amp; Single Malts
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-bar-amber">{beerWineCount}</p>
                <p className="text-xs text-bar-muted uppercase tracking-wider mt-0.5">
                  Beers &amp; Wines
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/bar/menu"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-bar-amber hover:text-bar-parchment font-semibold transition-colors"
              >
                <Wine className="w-3.5 h-3.5" />
                <span>Browse Complete Pour List</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Visual Editorial Pair — Authentic Bar Environment & Real Verified Drinks */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="bar-scroll-panel rounded-3xl overflow-hidden bg-bar-espresso border border-bar-brass/25 shadow-2xl flex flex-col"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src="/assets/bar/tandur-bartender-pour.webp"
                  alt="Tandùr bartender finishing a chili-rimmed mango margarita in front of the glowing bar shelves"
                  fill
                  sizes="(max-width: 640px) 100vw, 350px"
                  placeholder={imageBlurData["/assets/bar/tandur-bartender-pour.webp"] ? "blur" : "empty"}
                  blurDataURL={imageBlurData["/assets/bar/tandur-bartender-pour.webp"]}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bar-obsidian/85 via-transparent to-transparent" />
              </div>
              <div className="p-5 border-t border-bar-brass/15">
                <p className="text-[10px] uppercase tracking-widest text-bar-amber font-semibold">
                  Poured to Order
                </p>
                <h3 className="font-serif text-xl text-bar-parchment mt-1">
                  Handcrafted Cocktails &amp; Infusions
                </h3>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bar-scroll-panel rounded-3xl overflow-hidden bg-bar-espresso border border-bar-brass/25 shadow-2xl flex flex-col sm:translate-y-6"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src="/assets/bar/mocktails-collection.webp"
                  alt="Quartet of house-spiced zero-proof mocktails with lime, Tajin, and pineapple garnishes at Tandùr"
                  fill
                  sizes="(max-width: 640px) 100vw, 350px"
                  placeholder={imageBlurData["/assets/bar/mocktails-collection.webp"] ? "blur" : "empty"}
                  blurDataURL={imageBlurData["/assets/bar/mocktails-collection.webp"]}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bar-obsidian/85 via-transparent to-transparent" />
              </div>
              <div className="p-5 border-t border-bar-brass/15">
                <p className="text-[10px] uppercase tracking-widest text-bar-amber font-semibold">
                  Zero-Proof Botanical
                </p>
                <h3 className="font-serif text-xl text-bar-parchment mt-1">
                  House-Spiced Mocktails &amp; Refreshers
                </h3>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

