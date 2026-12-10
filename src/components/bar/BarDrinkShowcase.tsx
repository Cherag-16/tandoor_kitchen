"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, MotionValue } from "framer-motion";
import { ArrowRight, Sparkles, Wine } from "lucide-react";
import { barMenuItems, MenuItem } from "@/data/menuData";
import { imageBlurData } from "@/data/imageBlurData";
import { formatCurrency } from "@/lib/utils";
import { MenuItemModal } from "@/components/menu/MenuItemModal";

interface ShowcaseSlide {
  item: MenuItem;
  moodBg: string;
  accentLabel: string;
}

const SPOTLIGHT_CONFIG: Array<{
  id: string;
  moodBg: string;
  accentLabel: string;
}> = [
  {
    id: "cocktail-royal-smoke",
    moodBg: "radial-gradient(ellipse 70% 60% at 62% 48%, rgba(217, 154, 67, 0.22), transparent 70%)",
    accentLabel: "Spiced Amber Pour",
  },
  {
    id: "cocktail-kesari-royale",
    moodBg: "radial-gradient(ellipse 70% 60% at 62% 48%, rgba(235, 178, 72, 0.20), transparent 70%)",
    accentLabel: "Saffron & Botanical",
  },
  {
    id: "mocktail-masala-guava",
    moodBg: "radial-gradient(ellipse 70% 60% at 62% 48%, rgba(190, 92, 58, 0.24), transparent 70%)",
    accentLabel: "Zero-Proof Spritz",
  },
  {
    id: "cocktail-velvet-pistachio",
    moodBg: "radial-gradient(ellipse 70% 60% at 62% 48%, rgba(184, 138, 70, 0.20), transparent 70%)",
    accentLabel: "Espresso Velvet Martini",
  },
  {
    id: "mocktail-noor-mahal",
    moodBg: "radial-gradient(ellipse 70% 60% at 62% 48%, rgba(217, 154, 67, 0.16), transparent 70%)",
    accentLabel: "Floral Zero-Proof Cooler",
  },
];

function DrinkVisualSurface({
  item,
  accentLabel,
  priority = false,
}: {
  item: MenuItem;
  accentLabel: string;
  priority?: boolean;
}) {
  const blur = item.image ? imageBlurData[item.image] : undefined;

  if (item.image) {
    return (
      <div className="relative w-full h-full rounded-3xl overflow-hidden border border-bar-brass/30 bg-bar-espresso shadow-2xl">
        <Image
          src={item.image}
          alt={item.name}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 560px"
          placeholder={blur ? "blur" : "empty"}
          blurDataURL={blur}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bar-obsidian/80 via-transparent to-bar-obsidian/20" />
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full glass-bar text-[10px] uppercase tracking-widestPlus text-bar-amber font-semibold">
          {accentLabel}
        </span>
      </div>
    );
  }

  // Honest Bar Tasting Frame when individual drink photography is not yet published
  return (
    <div className="relative w-full h-full rounded-3xl overflow-hidden border border-bar-brass/30 bg-bar-espresso shadow-2xl flex flex-col items-center justify-center p-8 text-center">
      <Image
        src="/assets/bar/tandur-bar-crest-shelves.webp"
        alt=""
        fill
        sizes="(max-width: 1024px) 100vw, 560px"
        placeholder={imageBlurData["/assets/bar/tandur-bar-crest-shelves.webp"] ? "blur" : "empty"}
        blurDataURL={imageBlurData["/assets/bar/tandur-bar-crest-shelves.webp"]}
        className="object-cover opacity-25 scale-105"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-bar-obsidian/80 via-bar-obsidian/70 to-bar-obsidian/95"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center max-w-xs">
        <span className="px-3 py-1 rounded-full glass-bar text-[10px] uppercase tracking-widestPlus text-bar-amber font-semibold mb-6">
          {accentLabel}
        </span>

        <div className="relative w-28 h-28 sm:w-32 sm:h-32 mb-5 opacity-90">
          <Image
            src="/assets/branding/tandur_logo_light.png"
            alt=""
            fill
            sizes="128px"
            className="object-contain"
          />
        </div>

        <span className="text-[11px] uppercase tracking-widest text-bar-brass/90 font-medium">
          {item.subcategory} • Poured to Order
        </span>
      </div>
    </div>
  );
}

function ScrollDrinkSlide({
  slide,
  index,
  total,
  progress,
  onSelect,
}: {
  slide: ShowcaseSlide;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onSelect: (item: MenuItem) => void;
}) {
  const seg = 1 / total;
  const start = index * seg;
  const end = (index + 1) * seg;
  const fade = 0.045;
  const isFirst = index === 0;
  const isLast = index === total - 1;

  const opacity = useTransform(
    progress,
    isFirst
      ? [0, end - fade, end]
      : isLast
      ? [start - fade * 0.5, start + fade, 1]
      : [start - fade * 0.5, start + fade, end - fade, end],
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0]
  );

  const imageScale = useTransform(progress, [start, end], [0.94, 1.05]);
  const titleY = useTransform(
    progress,
    isFirst ? [0, end - fade] : [start - fade * 0.3, start + fade * 1.1],
    isFirst ? [0, 0] : [24, 0]
  );
  const detailsOpacity = useTransform(
    progress,
    isFirst
      ? [0, end - fade, end]
      : isLast
      ? [start + fade * 0.4, start + fade * 1.4, 1]
      : [start + fade * 0.4, start + fade * 1.4, end - fade, end],
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0]
  );
  const detailsY = useTransform(
    progress,
    isFirst ? [0, end - fade] : [start + fade * 0.3, start + fade * 1.4],
    isFirst ? [0, 0] : [20, 0]
  );
  const pointerEvents = useTransform(opacity, (val) => (val > 0.35 ? "auto" : "none"));

  return (
    <motion.div
      style={{ opacity, pointerEvents }}
      className="absolute inset-0 flex items-center"
    >
      {/* Per-drink shifting background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{ background: slide.moodBg }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Large Drink Visual Focal Stage */}
        <motion.div
          style={{ scale: imageScale }}
          className="lg:col-span-6 h-[52vh] max-h-[540px] w-full origin-center"
        >
          <DrinkVisualSurface item={slide.item} accentLabel={slide.accentLabel} />
        </motion.div>

        {/* Staggered Name -> Description & Price Editorial Reveal */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-widestPlus text-bar-amber font-semibold">
            <span>0{index + 1} / 0{total}</span>
            <span className="h-[1px] w-8 bg-bar-brass/50" />
            <span>{slide.item.category === "cocktails" ? "Signature Cocktail" : "Botanical Mocktail"}</span>
          </div>

          <motion.h3
            style={{ y: titleY }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-bar-parchment font-normal leading-[1.08]"
          >
            {slide.item.name}
          </motion.h3>

          <motion.div style={{ opacity: detailsOpacity, y: detailsY }} className="space-y-5">
            {slide.item.description && (
              <p className="text-base sm:text-lg text-bar-muted font-light leading-relaxed max-w-lg">
                {slide.item.description}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-bar-muted block">
                  House Pour Price
                </span>
                <span className="font-serif text-3xl text-bar-amber font-semibold">
                  {formatCurrency(slide.item.price)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onSelect(slide.item)}
                className="px-5 py-2.5 rounded-full glass-bar hover:border-bar-amber text-xs uppercase tracking-luxury font-semibold text-bar-parchment transition-colors"
              >
                Inspect Tasting Notes
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function DesktopScrollShowcase({
  slides,
  onSelect,
}: {
  slides: ShowcaseSlide[];
  onSelect: (item: MenuItem) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    return scrollYProgress.on("change", (val) => {
      const idx = Math.min(slides.length - 1, Math.max(0, Math.floor(val * slides.length)));
      setActiveIndex(idx);
    });
  }, [scrollYProgress, slides.length]);

  const jumpToStage = (idx: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetProgress = (idx + 0.35) / slides.length;
    window.scrollTo({
      top: top + targetProgress * scrollable,
      behavior: "smooth",
    });
  };

  return (
    <div ref={containerRef} className="relative h-[340vh] bg-bar-obsidian">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-24 pb-8">
        {/* Top bar indicator */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20 flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-widestPlus text-bar-amber font-semibold inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Scene 04 • Signature Drinks Showcase
            </span>
          </div>

          <Link
            href="/bar/menu"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-bar hover:border-bar-amber text-xs uppercase tracking-luxury font-semibold text-bar-parchment transition-all"
          >
            <Wine className="w-3.5 h-3.5 text-bar-amber" />
            <span>View All Drinks</span>
            <ArrowRight className="w-3.5 h-3.5 text-bar-amber" />
          </Link>
        </div>

        {/* Slides viewport */}
        <div className="relative flex-1 w-full">
          {slides.map((slide, idx) => (
            <ScrollDrinkSlide
              key={slide.item.id}
              slide={slide}
              index={idx}
              total={slides.length}
              progress={scrollYProgress}
              onSelect={onSelect}
            />
          ))}
        </div>

        {/* Bottom accessible step navigation pills */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Featured drinks">
            {slides.map((slide, idx) => (
              <button
                key={slide.item.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                onClick={() => jumpToStage(idx)}
                className={`px-3 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-semibold transition-all ${
                  activeIndex === idx
                    ? "bg-bar-amber text-bar-obsidian shadow-sm"
                    : "glass-bar text-bar-muted hover:text-bar-parchment"
                }`}
              >
                0{idx + 1}. {slide.item.name.split(" ").slice(0, 2).join(" ")}
              </button>
            ))}
          </div>

          <span className="hidden lg:inline text-[11px] uppercase tracking-widest text-bar-muted/75">
            Scroll through the pours
          </span>
        </div>
      </div>
    </div>
  );
}

export const BarDrinkShowcase: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [useCompactView, setUseCompactView] = useState(true);
  const [selectedDrink, setSelectedDrink] = useState<MenuItem | null>(null);

  const slides: ShowcaseSlide[] = useMemo(() => {
    const out: ShowcaseSlide[] = [];
    for (const cfg of SPOTLIGHT_CONFIG) {
      const found = barMenuItems.find((i) => i.id === cfg.id);
      if (found) {
        out.push({
          item: found,
          moodBg: cfg.moodBg,
          accentLabel: cfg.accentLabel,
        });
      }
    }
    return out;
  }, []);

  useEffect(() => {
    const checkViewport = () => {
      const compactViewport = window.innerWidth < 1024 || window.innerHeight < 640;
      setUseCompactView(compactViewport || Boolean(prefersReducedMotion));
    };
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, [prefersReducedMotion]);

  if (slides.length === 0) return null;

  return (
    <section
      aria-label="Signature Bar Drinks Showcase"
      className="relative bg-bar-obsidian text-bar-parchment border-t border-bar-brass/20"
    >
      {useCompactView ? (
        <div className="py-14 px-4 sm:px-6 max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widestPlus text-bar-amber font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Scene 04 • Signature Drinks
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-bar-parchment font-normal">
                Pours of the Evening
              </h2>
            </div>

            <Link
              href="/bar/menu"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-bar-amber font-semibold"
            >
              <span>View All Drinks</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-8">
            {slides.map((slide, idx) => (
              <article
                key={slide.item.id}
                className="bar-scroll-panel rounded-3xl overflow-hidden bg-bar-espresso border border-bar-brass/25 shadow-xl"
              >
                <div className="relative h-64 sm:h-72 w-full">
                  <DrinkVisualSurface item={slide.item} accentLabel={slide.accentLabel} />
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-bar-amber font-semibold block mb-1">
                        0{idx + 1} • {slide.item.subcategory}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl text-bar-parchment">
                        {slide.item.name}
                      </h3>
                    </div>
                    <span className="font-serif text-2xl text-bar-amber font-semibold shrink-0">
                      {formatCurrency(slide.item.price)}
                    </span>
                  </div>

                  {slide.item.description && (
                    <p className="text-sm text-bar-muted font-light leading-relaxed">
                      {slide.item.description}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedDrink(slide.item)}
                      className="text-xs uppercase tracking-luxury text-bar-amber hover:text-bar-parchment font-semibold transition-colors"
                    >
                      Inspect Details →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <DesktopScrollShowcase slides={slides} onSelect={setSelectedDrink} />
      )}

      <MenuItemModal
        dish={selectedDrink}
        isOpen={Boolean(selectedDrink)}
        onClose={() => setSelectedDrink(null)}
      />
    </section>
  );
};

