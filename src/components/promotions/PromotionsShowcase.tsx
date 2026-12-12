"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarClock, ChevronRight, Sparkles, Tag, Utensils, Wine } from "lucide-react";
import { PromotionItem } from "@/data/promotionsData";
import { imageBlurData } from "@/data/imageBlurData";
import { useBooking } from "@/components/providers/BookingProvider";
import { trackEvent } from "@/lib/analytics";
import { restaurantInfo } from "@/data/restaurantInfo";

interface PromotionsShowcaseProps {
  initialPromotions: PromotionItem[];
}

export const PromotionsShowcase: React.FC<PromotionsShowcaseProps> = ({
  initialPromotions,
}) => {
  const { openReservation } = useBooking();
  const [filter, setFilter] = useState<"all" | "kitchen" | "bar">("all");

  const filtered = useMemo(() => {
    if (filter === "all") return initialPromotions;
    return initialPromotions.filter((p) => p.domain === filter || p.domain === "both");
  }, [initialPromotions, filter]);

  const handlePromoAction = (promo: PromotionItem) => {
    trackEvent("promotion_click", {
      promotion_id: promo.id,
      domain: promo.domain,
    });

    if (promo.ctaHref === "#reserve") {
      openReservation("kitchen");
      return;
    }
    if (promo.ctaHref === "#reserve-bar") {
      openReservation("bar");
      return;
    }
  };

  return (
    <div className="space-y-7">
        {/* Filter Pills (single scrollable row following Modern Web Guidance tabs) */}
      <div
        role="tablist"
        aria-label="Filter promotions by section"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
      >
        {[
          { id: "all", label: "All Offers", icon: Tag },
          { id: "kitchen", label: "Tandùr Kitchen", icon: Utensils },
          { id: "bar", label: "Tandùr Bar", icon: Wine },
        ].map((tabItem) => {
          const Icon = tabItem.icon;
          const active = filter === tabItem.id;
          return (
            <button
              key={tabItem.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tabItem.id as "all" | "kitchen" | "bar")}
              className={`relative shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold transition-colors ${
                active
                  ? "bg-terracotta-600 text-white shadow-sm border border-terracotta-700"
                  : "bg-cream-50 text-espresso-700 border border-cream-300 hover:bg-cream-200"
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{tabItem.label}</span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="p-12 rounded-3xl bg-cream-50 border border-cream-300 text-center space-y-3">
          <Sparkles className="w-6 h-6 text-terracotta-600 mx-auto" />
          <h2 className="font-serif text-2xl text-espresso-900">
            New Seasonal Features Coming Soon
          </h2>
          <p className="text-sm text-espresso-600 max-w-md mx-auto">
            No active offers are currently listed under this category. Call{" "}
            <a href={`tel:${restaurantInfo.phone}`} className="underline font-semibold text-terracotta-700">
              {restaurantInfo.phoneFormatted}
            </a>{" "}
            or explore our full menus.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {filtered.map((promo, index) => {
            const isBarPromo = promo.domain === "bar";
            const isActionModal =
              promo.ctaHref === "#reserve" || promo.ctaHref === "#reserve-bar";

            return (
              <motion.article
                key={promo.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
                className={`group rounded-3xl overflow-hidden border flex flex-col justify-between shadow-sm transition-shadow hover:shadow-luxury ${
                  isBarPromo
                    ? "bg-espresso-900 text-cream-100 border-spice-500/30"
                    : "bg-cream-50 text-espresso-900 border-cream-300"
                }`}
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-espresso-900">
                    <Image
                      src={promo.image || "/assets/promotions/biryani-special.webp"}
                      alt={promo.title}
                      fill
                      unoptimized={promo.image?.startsWith("data:")}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      priority={index === 0}
                      placeholder={imageBlurData[promo.image] ? "blur" : undefined}
                      blurDataURL={imageBlurData[promo.image]}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      {promo.badge && (
                        <span
                          className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-semibold backdrop-blur-md border ${
                            isBarPromo
                              ? "bg-bar-obsidian/80 text-bar-amber border-bar-amber/40"
                              : "bg-cream-50/90 text-terracotta-700 border-cream-300"
                          }`}
                        >
                          {promo.badge}
                        </span>
                      )}
                      <span className="px-2.5 py-1 rounded-full bg-black/60 text-cream-100 text-[10px] uppercase tracking-wider font-medium backdrop-blur-md">
                        {promo.domain === "kitchen"
                          ? "Tandùr Kitchen"
                          : promo.domain === "bar"
                            ? "Tandùr Bar"
                            : "Kitchen & Bar"}
                      </span>
                    </div>

                    {promo.offerPrice && (
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                        <span className="px-3.5 py-1.5 rounded-full bg-spice-500 text-espresso-950 font-semibold text-xs tracking-wide shadow-md">
                          {promo.offerPrice}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-7 space-y-3">
                    {promo.scheduleText && (
                      <p
                        className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold ${
                          isBarPromo ? "text-bar-amber" : "text-terracotta-600"
                        }`}
                      >
                        <CalendarClock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{promo.scheduleText}</span>
                      </p>
                    )}

                    <h2
                      className={`font-serif text-2xl sm:text-3xl font-normal leading-snug ${
                        isBarPromo ? "text-bar-parchment" : "text-espresso-900"
                      }`}
                    >
                      {promo.title}
                    </h2>

                    {promo.subtitle && (
                      <p
                        className={`text-xs font-medium uppercase tracking-wider ${
                          isBarPromo ? "text-cream-300/80" : "text-espresso-500"
                        }`}
                      >
                        {promo.subtitle}
                      </p>
                    )}

                    <p
                      className={`text-sm leading-relaxed font-light ${
                        isBarPromo ? "text-bar-muted" : "text-espresso-700"
                      }`}
                    >
                      {promo.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t flex flex-wrap items-center justify-between gap-4 ${
                    isBarPromo ? "border-white/10" : "border-cream-200"
                  }`}
                >
                  {promo.terms ? (
                    <p
                      className={`text-[11px] max-w-sm leading-relaxed ${
                        isBarPromo ? "text-cream-300/70" : "text-espresso-500"
                      }`}
                    >
                      {promo.terms}
                    </p>
                  ) : (
                    <span />
                  )}

                  {isActionModal ? (
                    <button
                      type="button"
                      onClick={() => handlePromoAction(promo)}
                      className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs uppercase tracking-luxury font-semibold transition-colors cursor-pointer ${
                        isBarPromo
                          ? "bg-bar-amber hover:bg-spice-400 text-bar-obsidian"
                          : "bg-terracotta-600 hover:bg-terracotta-700 text-white"
                      }`}
                    >
                      <span>{promo.ctaLabel || "Reserve a Table"}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <Link
                      href={promo.ctaHref || "/menu"}
                      onClick={() => handlePromoAction(promo)}
                      className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs uppercase tracking-luxury font-semibold transition-colors ${
                        isBarPromo
                          ? "bg-bar-amber hover:bg-spice-400 text-bar-obsidian"
                          : "bg-terracotta-600 hover:bg-terracotta-700 text-white"
                      }`}
                    >
                      <span>{promo.ctaLabel || "Explore Offer"}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
};
