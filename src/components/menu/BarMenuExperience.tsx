"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Sparkles, UtensilsCrossed, X, ShieldCheck, Wine } from "lucide-react";
import {
  barMenuItems as staticBarItems,
  barCategories as staticBarCategories,
  MenuCategory,
  MenuItem,
} from "@/data/menuData";
import { restaurantInfo } from "@/data/restaurantInfo";
import { formatCurrency } from "@/lib/utils";
import { imageBlurData } from "@/data/imageBlurData";
import { MenuItemModal } from "./MenuItemModal";
import { trackEvent } from "@/lib/analytics";

type BarQuickFilter = "all" | "featured" | "zero-proof" | "veg";

export const BarMenuExperience: React.FC = () => {
  const [items, setItems] = useState<MenuItem[]>(
    staticBarItems.filter((item) => item.domain === "bar")
  );
  const [activeCategory, setActiveCategory] = useState<"all" | MenuCategory>("all");
  const [quickFilter, setQuickFilter] = useState<BarQuickFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    trackEvent("bar_menu_view", { domain: "bar" });
    let cancelled = false;
    fetch("/api/menu?domain=bar")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && Array.isArray(data?.items) && data.items.length > 0) {
          // Enforce strict domain separation on the client as well as API
          const strictBar = (data.items as MenuItem[]).filter((i) => i.domain === "bar");
          if (strictBar.length > 0) setItems(strictBar);
        }
      })
      .catch(() => { });
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (item.domain !== "bar" || item.available === false) return false;
      if (activeCategory !== "all" && item.category !== activeCategory) return false;
      if (quickFilter === "featured" && !item.featured) return false;
      if (quickFilter === "zero-proof" && item.category !== "mocktails") return false;
      if (quickFilter === "veg" && item.dietaryType !== "veg") return false;
      if (q) {
        const hay = `${item.name} ${item.description || ""} ${item.subcategory || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, activeCategory, quickFilter, searchQuery]);

  const groupedSections = useMemo(() => {
    return staticBarCategories
      .map((cat) => ({
        meta: cat,
        items: filteredItems.filter((i) => i.category === cat.id),
      }))
      .filter((sec) => sec.items.length > 0);
  }, [filteredItems]);

  const renderPriceDisplay = (item: MenuItem) => {
    if (item.variants && item.variants.length > 0) {
      return (
        <div className="flex flex-wrap items-center justify-end gap-1.5 text-xs shrink-0">
          {item.variants.map((v) => (
            <span
              key={v.label}
              className="px-2 py-0.5 rounded-lg bg-bar-obsidian border border-bar-brass/25 text-bar-parchment whitespace-nowrap"
            >
              <span className="text-[10px] text-bar-muted mr-1">{v.label}</span>
              <strong className="font-serif text-sm text-bar-amber">
                {formatCurrency(v.price)}
              </strong>
            </span>
          ))}
        </div>
      );
    }
    return (
      <span className="font-serif text-lg text-bar-amber font-semibold shrink-0">
        {formatCurrency(item.price)}
      </span>
    );
  };

  return (
    <div className="w-full text-bar-parchment">
      {/* Sticky Dark Editorial Filter Rail */}
      <div className="sticky top-[56px] sm:top-[64px] z-30 bg-bar-obsidian/95 backdrop-blur-xl border-y border-bar-brass/25 py-3 sm:py-3.5 mb-8 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 shadow-xl space-y-3">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
            role="tablist"
            aria-label="Bar menu categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${activeCategory === "all"
                  ? "bg-bar-amber text-bar-obsidian shadow-sm"
                  : "bg-bar-espresso text-bar-muted border border-bar-brass/25 hover:text-bar-parchment"
                }`}
            >
              All Pourings ({items.length})
            </button>

            {staticBarCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${activeCategory === cat.id
                    ? "bg-bar-amber text-bar-obsidian shadow-sm"
                    : "bg-bar-espresso text-bar-muted border border-bar-brass/25 hover:text-bar-parchment"
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-2.5 shrink-0 w-full lg:w-auto">
            <div className="relative flex-1 min-w-0 sm:w-60">
              <Search className="w-3.5 h-3.5 text-bar-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cocktails, whisky, wine..."
                aria-label="Search Bar menu"
                className="w-full pl-8 pr-7 py-1.5 rounded-full bg-bar-espresso border border-bar-brass/25 text-xs text-bar-parchment placeholder:text-bar-muted/60 focus:outline-none focus:border-bar-amber"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-bar-muted hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <Link
              href="/menu"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cream-100 text-espresso-900 text-[11px] font-semibold whitespace-nowrap hover:bg-cream-200 transition-colors"
            >
              <UtensilsCrossed className="w-3 h-3 text-terracotta-600" />
              <span>Kitchen Menu →</span>
            </Link>
          </div>
        </div>

        {/* Secondary Pour Filters */}
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-bar-brass/15">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Quick bar filters">
            {(
              [
                { id: "all", label: "All Selections" },
                { id: "featured", label: "House Signatures" },
                { id: "zero-proof", label: "Zero-Proof Mocktails" },
                { id: "veg", label: "Vegetarian Friendly" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={quickFilter === f.id}
                onClick={() => setQuickFilter(f.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors ${
                  quickFilter === f.id
                    ? "bg-bar-mahogany text-bar-amber border border-bar-amber/50"
                    : "text-bar-muted hover:text-bar-parchment border border-transparent"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <span className="text-[11px] text-bar-muted">
            Showing <strong className="text-bar-amber">{filteredItems.length}</strong> of {items.length} bar selections
          </span>
        </div>
      </div>

      {groupedSections.length === 0 ? (
        <div className="py-14 px-6 text-center rounded-3xl bg-bar-espresso border border-bar-brass/25 max-w-xl mx-auto">
          <p className="font-serif text-2xl text-bar-parchment mb-2">No matching pours found</p>
          <p className="text-xs text-bar-muted mb-4">
            Reset category or search filters to view the complete Craft Bar &amp; Lounge selection.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setQuickFilter("all");
              setSearchQuery("");
            }}
            className="px-5 py-2 rounded-full bg-bar-amber text-bar-obsidian text-xs uppercase tracking-luxury font-semibold"
          >
            Show All Bar Menu
          </button>
        </div>
      ) : (
        <div className="space-y-8 sm:space-y-10">
          {groupedSections.map(({ meta, items: secItems }) => {
            const subNames = Array.from(new Set(secItems.map((i) => i.subcategory || "")));
            const isCardRich = meta.id === "cocktails" || meta.id === "mocktails";

            return (
              <section key={meta.id} id={`bar-course-${meta.id}`} className="scroll-mt-36">
                <div className="border-b border-bar-brass/30 pb-3 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <span className="text-[11px] uppercase tracking-widestPlus text-bar-amber font-semibold block">
                      {meta.subtitle}
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl text-bar-parchment font-normal">
                      {meta.label}
                    </h2>
                  </div>
                  <span className="text-xs uppercase tracking-widest text-bar-muted">
                    {secItems.length} Items
                  </span>
                </div>

                <div className="space-y-8">
                  {subNames.map((sub) => {
                    const subItems = secItems.filter((i) => (i.subcategory || "") === sub);
                    return (
                      <div key={sub || meta.id}>
                        {subNames.length > 1 && sub && (
                          <h3 className="text-xs uppercase tracking-widestPlus font-bold text-bar-amber mb-4 flex items-center gap-3">
                            <span>{sub}</span>
                            <span className="flex-1 h-[1px] bg-bar-brass/20" />
                          </h3>
                        )}

                        {isCardRich ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {subItems.map((item) => {
                              const blur = item.image ? imageBlurData[item.image] : undefined;
                              return (
                                <button
                                  type="button"
                                  key={item.id}
                                  onClick={() => {
                                    setSelectedItem(item);
                                    trackEvent("menu_item_click", {
                                      item_id: item.id,
                                      category: item.category,
                                    });
                                  }}
                                  className="text-left group rounded-2xl bg-bar-espresso/95 border border-bar-brass/25 hover:border-bar-amber/65 transition-all flex flex-col justify-between shadow-lg overflow-hidden"
                                >
                                  {item.image ? (
                                    <div className="relative w-full aspect-[4/3] bg-bar-obsidian overflow-hidden">
                                      <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 400px"
                                        placeholder={blur ? "blur" : "empty"}
                                        blurDataURL={blur}
                                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105 opacity-95"
                                      />
                                      <div className="absolute inset-0 bg-gradient-to-t from-bar-espresso via-transparent to-transparent" />
                                    </div>
                                  ) : (
                                    <div className="px-5 pt-4 pb-2 border-b border-bar-brass/15 bg-bar-obsidian/55 flex items-center justify-between w-full">
                                      <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-bar-amber font-semibold">
                                        <Wine className="w-3 h-3" />
                                        {item.category === "cocktails"
                                          ? "Craft Cocktail"
                                          : "Zero-Proof Mocktail"}
                                      </span>
                                      <span className="text-[10px] uppercase tracking-widest text-bar-muted/80">
                                        Poured to Order
                                      </span>
                                    </div>
                                  )}

                                  <div className="p-5 flex-1 flex flex-col justify-between w-full">
                                    <div>
                                      <div className="flex items-start justify-between gap-3 mb-2">
                                        <h4 className="font-serif text-xl text-bar-parchment group-hover:text-bar-amber transition-colors">
                                          {item.name}
                                        </h4>
                                        {renderPriceDisplay(item)}
                                      </div>
                                      {item.description && (
                                        <p className="text-xs text-bar-muted font-light leading-relaxed">
                                          {item.description}
                                        </p>
                                      )}
                                    </div>

                                    <div className="mt-4 pt-3 border-t border-bar-brass/15 flex items-center justify-between text-[10px] uppercase tracking-widest text-bar-muted">
                                      <span>
                                        {item.category === "cocktails" ? "Signature Pour" : "Zero-Proof"}
                                      </span>
                                      {item.featured && (
                                        <span className="inline-flex items-center gap-1 text-bar-amber font-semibold">
                                          <Sparkles className="w-2.5 h-2.5" /> House Selection
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 rounded-2xl bg-bar-espresso/90 border border-bar-brass/25 p-5">
                            {subItems.map((item) => {
                              const thumbBlur = item.image ? imageBlurData[item.image] : undefined;
                              return (
                                <button
                                  type="button"
                                  key={item.id}
                                  onClick={() => setSelectedItem(item)}
                                  className="text-left group py-2.5 border-b border-bar-brass/15 last:border-b-0 flex items-center justify-between gap-3 hover:bg-white/[0.04] px-2 -mx-2 rounded-xl transition-colors"
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    {item.image && (
                                      <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-bar-brass/30 bg-bar-obsidian shrink-0">
                                        <Image
                                          src={item.image}
                                          alt={item.name}
                                          fill
                                          sizes="48px"
                                          placeholder={thumbBlur ? "blur" : "empty"}
                                          blurDataURL={thumbBlur}
                                          className="object-cover"
                                        />
                                      </div>
                                    )}
                                    <div className="min-w-0">
                                      <span className="font-serif text-base sm:text-lg text-bar-parchment group-hover:text-bar-amber transition-colors block truncate">
                                        {item.name}
                                      </span>
                                      {item.description && (
                                        <span className="text-xs text-bar-muted font-light block truncate">
                                          {item.description}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  {renderPriceDisplay(item)}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Bar Footer Note */}
      <div className="mt-10 p-4 rounded-2xl bg-bar-espresso border border-bar-brass/25 flex items-center justify-center gap-2.5 text-xs text-bar-muted max-w-2xl mx-auto text-center">
        <ShieldCheck className="w-4 h-4 text-bar-amber shrink-0" />
        <span>{restaurantInfo.responsibleDrinkingNotice}</span>
      </div>

      <MenuItemModal
        dish={selectedItem}
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
};
