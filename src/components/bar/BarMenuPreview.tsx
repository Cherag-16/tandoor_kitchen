"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Wine } from "lucide-react";
import { barCategories, barMenuItems, MenuCategory, MenuItem } from "@/data/menuData";
import { formatCurrency } from "@/lib/utils";
import { MenuItemModal } from "@/components/menu/MenuItemModal";

export const BarMenuPreview: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("cocktails");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const visibleItems = useMemo(() => {
    return barMenuItems.filter(
      (item) => item.domain === "bar" && item.category === activeCategory && item.available !== false
    );
  }, [activeCategory]);

  const activeMeta = barCategories.find((c) => c.id === activeCategory);

  const renderPrice = (item: MenuItem) => {
    if (item.variants?.length) {
      return (
        <span className="text-xs sm:text-sm font-serif text-bar-amber shrink-0 whitespace-nowrap">
          {item.variants.map((v) => `${v.label} ${formatCurrency(v.price)}`).join(" | ")}
        </span>
      );
    }
    return (
      <span className="font-serif text-lg sm:text-xl text-bar-amber font-semibold shrink-0">
        {formatCurrency(item.price)}
      </span>
    );
  };

  return (
    <section
      id="bar-menu-preview"
      className="relative py-16 sm:py-24 bg-bar-espresso text-bar-parchment border-t border-bar-brass/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widestPlus text-bar-amber font-semibold mb-2">
              <Wine className="w-3.5 h-3.5" />
              Scene 05 • Bar Menu Broadsheet
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-bar-parchment font-normal leading-tight mb-3">
              Curated Pourings &amp; Bar Fare
            </h2>
            <p className="text-sm sm:text-base text-bar-muted font-light leading-relaxed">
              Every cocktail, mocktail, spirit pour (30ml / 60ml), draught pint, wine bottle, and crisp bar bite prepared exclusively by our Craft Bar team.
            </p>
          </div>

          {/* Verified Bar Category Switcher */}
          <div
            className="flex flex-wrap gap-1.5 p-1.5 rounded-full bg-bar-obsidian border border-bar-brass/25 self-start"
            role="tablist"
            aria-label="Preview bar categories"
          >
            {barCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all ${
                  activeCategory === cat.id
                    ? "bg-bar-amber text-bar-obsidian shadow-sm"
                    : "text-bar-muted hover:text-bar-parchment"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Broadsheet Panel */}
        <div className="rounded-3xl bg-bar-obsidian/90 border border-bar-brass/25 p-6 sm:p-10 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-bar-brass/20">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl text-bar-parchment">
                {activeMeta?.label}
              </h3>
              <p className="text-xs text-bar-muted">{activeMeta?.subtitle}</p>
            </div>
            <span className="text-xs uppercase tracking-widest text-bar-amber font-semibold">
              {visibleItems.length} Selections Available
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
            {visibleItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                className="text-left group py-3 border-b border-bar-brass/15 hover:bg-white/[0.03] px-3 -mx-3 rounded-xl transition-colors"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-serif text-lg sm:text-xl text-bar-parchment group-hover:text-bar-amber transition-colors">
                    {item.name}
                  </span>
                  <span className="flex-1 h-[1px] dot-leader-brass opacity-40 hidden sm:block" />
                  {renderPrice(item)}
                </div>

                <div className="flex items-center justify-between gap-3 mt-1">
                  <p className="text-xs text-bar-muted font-light line-clamp-2">
                    {item.description || `${item.subcategory} • Poured at the Tandùr Craft Bar`}
                  </p>
                  {item.featured && (
                    <span className="text-[10px] uppercase tracking-wider text-bar-amber shrink-0 font-semibold">
                      Featured
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-bar-brass/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-bar-muted">
              Click any item for full tasting notes and pour details.
            </p>
            <Link
              href="/bar/menu"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-bar-amber hover:bg-bar-brass text-bar-obsidian text-xs uppercase tracking-luxury font-semibold transition-all shadow-lg"
            >
              <span>EXPLORE THE COMPLETE BAR MENU</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <MenuItemModal
        dish={selectedItem}
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
};

