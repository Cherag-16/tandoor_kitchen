"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { barMenuItems, MenuItem } from "@/data/menuData";
import { imageBlurData } from "@/data/imageBlurData";
import { formatCurrency } from "@/lib/utils";
import { MenuItemModal } from "@/components/menu/MenuItemModal";

interface ShowcaseSlide {
  item: MenuItem;
  accentLabel: string;
}

const SPOTLIGHT_CONFIG: Array<{
  id: string;
  accentLabel: string;
}> = [
  {
    id: "cocktail-royal-smoke",
    accentLabel: "Spiced Amber Smoke",
  },
  {
    id: "cocktail-bombay-mango",
    accentLabel: "Mango & Chili Tajin",
  },
  {
    id: "cocktail-rose-silk",
    accentLabel: "Rose & Lychee Coupe",
  },
  {
    id: "cocktail-velvet-pistachio",
    accentLabel: "Espresso & Pistachio",
  },
];

function DrinkVisualSurface({
  item,
  accentLabel,
}: {
  item: MenuItem;
  accentLabel: string;
}) {
  const blur = item.image ? imageBlurData[item.image] : undefined;

  if (item.image) {
    return (
      <div className="relative w-full h-full overflow-hidden bg-bar-obsidian">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 1024px) 260px, 310px"
          placeholder={blur ? "blur" : "empty"}
          blurDataURL={blur}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bar-espresso/90 via-bar-obsidian/15 to-transparent" />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full glass-bar text-[9px] uppercase tracking-wider text-bar-amber font-semibold">
          {accentLabel}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-bar-obsidian flex flex-col items-center justify-center p-4 text-center">
      <Image
        src="/assets/bar/tandur-bar-crest-shelves.webp"
        alt=""
        fill
        sizes="(max-width: 1024px) 260px, 310px"
        placeholder={imageBlurData["/assets/bar/tandur-bar-crest-shelves.webp"] ? "blur" : "empty"}
        blurDataURL={imageBlurData["/assets/bar/tandur-bar-crest-shelves.webp"]}
        className="object-cover opacity-25"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-bar-obsidian/80 via-bar-obsidian/70 to-bar-obsidian/95"
        aria-hidden="true"
      />
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative w-16 h-20 mb-2 opacity-95">
          <Image
            src="/assets/branding/tandur_logo_gold.png"
            alt=""
            fill
            sizes="80px"
            className="object-contain"
          />
        </div>
        <span className="text-[10px] uppercase tracking-widest text-bar-brass font-medium">
          {accentLabel}
        </span>
      </div>
    </div>
  );
}

export const BarDrinkShowcase: React.FC = () => {
  const [selectedDrink, setSelectedDrink] = useState<MenuItem | null>(null);

  const slides: ShowcaseSlide[] = useMemo(() => {
    const out: ShowcaseSlide[] = [];
    for (const cfg of SPOTLIGHT_CONFIG) {
      const found = barMenuItems.find((i) => i.id === cfg.id);
      if (found) {
        out.push({
          item: found,
          accentLabel: cfg.accentLabel,
        });
      }
    }
    return out;
  }, []);

  if (slides.length === 0) return null;

  return (
    <section
      aria-label="Signature Bar Drinks Showcase"
      className="relative py-9 sm:py-12 bg-bar-obsidian text-bar-parchment border-t border-bar-brass/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widestPlus text-bar-amber font-semibold mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Signature Drinks
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-bar-parchment font-normal leading-tight">
              Pours of the Evening
            </h2>
          </div>

          <Link
            href="/bar/menu"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-bar-amber hover:text-bar-parchment font-semibold transition-colors shrink-0"
          >
            <span>View All Drinks</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Single Horizontal Line Row Across All Viewports */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 lg:pb-0 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible">
          {slides.map((slide, idx) => (
            <article
              key={slide.item.id}
              onClick={() => setSelectedDrink(slide.item)}
              className="group cursor-pointer w-[245px] sm:w-[260px] lg:w-auto shrink-0 snap-start rounded-2xl overflow-hidden bg-bar-espresso border border-bar-brass/25 hover:border-bar-amber/60 shadow-lg transition-all flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full shrink-0">
                <DrinkVisualSurface item={slide.item} accentLabel={slide.accentLabel} />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="text-[10px] uppercase tracking-widest text-bar-amber font-semibold">
                      0{idx + 1} • Cocktail
                    </span>
                    <span className="font-serif text-base sm:text-lg text-bar-amber font-semibold leading-none shrink-0">
                      {formatCurrency(slide.item.price)}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl text-bar-parchment group-hover:text-bar-amber transition-colors leading-snug line-clamp-1">
                    {slide.item.name}
                  </h3>

                  {slide.item.description && (
                    <p className="text-xs text-bar-muted font-light leading-relaxed line-clamp-2 mt-1">
                      {slide.item.description}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedDrink(slide.item);
                  }}
                  className="text-left text-[11px] uppercase tracking-luxury text-bar-amber hover:text-bar-parchment font-semibold transition-colors pt-1 border-t border-bar-brass/15"
                >
                  Inspect Details →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <MenuItemModal
        dish={selectedDrink}
        isOpen={Boolean(selectedDrink)}
        onClose={() => setSelectedDrink(null)}
      />
    </section>
  );
};
