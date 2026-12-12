"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Wine, Calendar, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { barMenuItems } from "@/data/menuData";
import { imageBlurData } from "@/data/imageBlurData";
import { useBooking } from "@/components/providers/BookingProvider";

interface CraftBarSectionProps {
  onOpenReservation?: () => void;
  isStandalonePage?: boolean;
}

export const CraftBarSection: React.FC<CraftBarSectionProps> = ({
  onOpenReservation,
  isStandalonePage = false,
}) => {
  const { openReservation } = useBooking();
  const [activeTab, setActiveTab] = useState<"featured" | "cocktails" | "mocktails" | "bites">("featured");

  const filteredItems = barMenuItems
    .filter((item) => {
      if (activeTab === "cocktails") return item.category === "cocktails";
      if (activeTab === "mocktails") return item.category === "mocktails";
      if (activeTab === "bites") return item.category === "small-bites";
      return item.featured;
    })
    .slice(0, 6);

  const handleReserve = () => {
    if (onOpenReservation) onOpenReservation();
    else openReservation("bar");
  };

  return (
    <section
      id="craft-bar"
      className={`relative w-full overflow-hidden bg-bar-obsidian text-bar-parchment bar-ambiance-pattern ${
        isStandalonePage ? "py-10 sm:py-12" : "py-10 sm:py-14"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          theme="bar"
          subtitle="Evening Cocktail Bar & Lounge"
          title="Crafted Infusions, Spirits & Lounge Seating"
          description="Saffron-cardamom cocktails, house-smoked classics, zero-proof spice refreshers, single malts, wine, and crisp bar bites in Oakville."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center mb-8">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden bg-bar-espresso border border-bar-brass/25 shadow-2xl relative aspect-[4/3]">
            <Image
              src="/assets/bar/tandur-bar-interior.webp"
              alt="Inside Tandùr Craft Bar & Lounge with warm timber ceiling Edison lights and illuminated shelves"
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              placeholder={imageBlurData["/assets/bar/tandur-bar-interior.webp"] ? "blur" : "empty"}
              blurDataURL={imageBlurData["/assets/bar/tandur-bar-interior.webp"]}
              className="object-cover object-[center_45%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bar-obsidian/80 via-transparent to-bar-obsidian/25 pointer-events-none" />
            <div className="absolute top-4 left-4 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-bar text-bar-amber text-[10px] uppercase tracking-luxury font-semibold">
                <Sparkles className="w-3 h-3" /> Inside Tandùr Bar
              </span>
            </div>
            <div className="absolute bottom-4 left-5 right-5 pointer-events-none">
              <p className="font-serif text-lg text-bar-parchment">
                Warm Edison Canopy &amp; Illuminated Spirits Bar
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden relative aspect-[4/5] border border-bar-brass/25">
                <Image
                  src="/assets/bar/smoked-rose-martini.webp"
                  alt="Smoked Rose Martini crowned with aromatic vapor beneath the -BAR- glow at Tandùr"
                  fill
                  sizes="(max-width: 1024px) 50vw, 320px"
                  placeholder={imageBlurData["/assets/bar/smoked-rose-martini.webp"] ? "blur" : "empty"}
                  blurDataURL={imageBlurData["/assets/bar/smoked-rose-martini.webp"]}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bar-obsidian/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-serif text-bar-parchment">
                  Smoked Craft Martinis
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden relative aspect-[4/5] border border-bar-brass/25">
                <Image
                  src="/assets/bar/royal-smoke-old-fashioned.webp"
                  alt="Royal Smoke Old Fashioned cocktail prepared tableside at Tandùr Oakville"
                  fill
                  sizes="(max-width: 1024px) 50vw, 320px"
                  placeholder={imageBlurData["/assets/bar/royal-smoke-old-fashioned.webp"] ? "blur" : "empty"}
                  blurDataURL={imageBlurData["/assets/bar/royal-smoke-old-fashioned.webp"]}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bar-obsidian/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-serif text-bar-parchment">
                  Smoked Craft Cocktails
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-bar-muted">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-bar-brass shrink-0" />
                <span>Signature cocktails, 9 zero-proof mocktails, spirits (30ml/60ml), wine &amp; draught beer</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-bar-brass shrink-0" />
                <span>Bar &amp; lounge open daily 12:00 PM – 10:00 PM • Walk-ins &amp; seat requests welcome</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={handleReserve}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-bar-brass hover:bg-bar-amber text-bar-obsidian text-xs uppercase tracking-luxury font-semibold transition-all"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Reserve Bar Seat</span>
              </button>

              <Link
                href={isStandalonePage ? "/bar/menu" : "/bar"}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-bar-brass/40 hover:border-bar-brass text-bar-parchment text-xs uppercase tracking-luxury font-semibold transition-all"
              >
                <Wine className="w-3.5 h-3.5 text-bar-brass" />
                <span>{isStandalonePage ? "Full Bar & Spirits Menu" : "Enter Craft Bar Experience"}</span>
                <ArrowRight className="w-3.5 h-3.5 text-bar-brass" />
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-bar-brass/20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[10px] uppercase tracking-widestPlus text-bar-brass font-semibold block">
                Highlights From the Bar
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-bar-parchment font-normal">
                Cocktails, Mocktails &amp; Bar Bites
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5 bg-bar-espresso p-1 rounded-full border border-bar-brass/20 self-start">
              {[
                { id: "featured", label: "Signature Pours" },
                { id: "cocktails", label: "Cocktails" },
                { id: "mocktails", label: "Mocktails" },
                { id: "bites", label: "Small Bites" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id as typeof activeTab)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all ${
                    activeTab === t.id
                      ? "bg-bar-brass text-bar-obsidian"
                      : "text-bar-muted hover:text-bar-parchment"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-bar-espresso/90 border border-bar-brass/20 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h4 className="font-serif text-lg text-bar-parchment">{item.name}</h4>
                    <span className="font-serif text-lg text-bar-brass font-semibold shrink-0">
                      ${item.price}
                    </span>
                  </div>
                  <p className="text-xs text-bar-muted font-light leading-relaxed">
                    {item.description || "Prepared fresh to order at the bar counter."}
                  </p>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-bar-brass/80 mt-3 pt-2.5 border-t border-bar-brass/15">
                  {item.subcategory}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/bar/menu"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-bar-espresso hover:bg-bar-mahogany border border-bar-brass/40 text-bar-brass text-xs uppercase tracking-luxury font-semibold transition-all"
            >
              <span>View Complete Bar, Spirits, Beer &amp; Wine Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
