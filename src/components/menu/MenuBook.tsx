"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowRight, UtensilsCrossed } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { kitchenCategories, kitchenMenuItems, MenuCategory, MenuItem } from "@/data/menuData";
import { formatCurrency } from "@/lib/utils";
import { imageBlurData } from "@/data/imageBlurData";

const MenuItemModal = dynamic(
  () => import("@/components/menu/MenuItemModal").then((m) => m.MenuItemModal),
  { ssr: false }
);

interface MenuBookProps {
  onOpenReservation?: () => void;
}

export const MenuBook: React.FC<MenuBookProps> = ({ onOpenReservation }) => {
  const [activeCat, setActiveCat] = useState<MenuCategory>("appetizers");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const activeItems = kitchenMenuItems.filter((item) => item.category === activeCat);
  const featuredItem = activeItems.find((i) => i.image) || activeItems[0];
  const categoryMeta = kitchenCategories.find((c) => c.id === activeCat);

  return (
    <section
      id="menu"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative"
    >
      <div id="menu-book" className="absolute -top-20 left-0" />

      <SectionHeading
        subtitle="Curated Culinary Selection"
        title="Kitchen Menu Preview"
        description="Browse courses from our clay oven and simmering handi kitchen, or open the complete interactive menu."
      />

      {/* Category Tabs */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
        {kitchenCategories.map((cat) => (
          <button
            type="button"
            key={cat.id}
            onClick={() => setActiveCat(cat.id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
              activeCat === cat.id
                ? "bg-terracotta-600 text-white shadow-sm"
                : "bg-cream-50 text-espresso-700 border border-cream-300 hover:border-terracotta-400"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Editorial Broadsheet Preview + Arched Photo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-cream-50 rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-luxury">
        <div className="lg:col-span-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 mb-5 border-b border-spice-400/50">
            <div>
              <span className="text-[10px] uppercase tracking-widestPlus text-terracotta-600 font-bold block">
                {categoryMeta?.subtitle}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-espresso-900 font-normal">
                {categoryMeta?.label} ({activeItems.length})
              </h3>
            </div>
            {categoryMeta?.note && (
              <span className="text-xs italic font-serif text-terracotta-700">
                {categoryMeta.note}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
            {activeItems.map((dish) => (
              <button
                type="button"
                key={dish.id}
                onClick={() => setSelectedDish(dish)}
                className="text-left py-2 border-b border-cream-200/80 last:border-b-0 hover:bg-terracotta-50/50 px-2 -mx-2 rounded-xl transition-colors group"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-serif text-base text-espresso-900 font-medium group-hover:text-terracotta-700">
                    {dish.name}
                  </span>
                  <span className="font-serif text-base text-terracotta-700 font-semibold shrink-0">
                    {formatCurrency(dish.price)}
                  </span>
                </div>
                {dish.description && (
                  <p className="text-[11px] text-espresso-600 font-light line-clamp-1 mt-0.5">
                    {dish.description}
                  </p>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Arched Course Spotlight */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
          {featuredItem?.image ? (
            <div className="relative aspect-[4/5] w-full max-w-xs mx-auto rounded-t-full rounded-b-2xl overflow-hidden border-2 border-spice-400/40 bg-cream-200 shadow-md">
              <Image
                src={featuredItem.image}
                alt={featuredItem.name}
                fill
                sizes="320px"
                placeholder={imageBlurData[featuredItem.image] ? "blur" : "empty"}
                blurDataURL={imageBlurData[featuredItem.image]}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white text-center">
                <p className="font-serif text-lg">{featuredItem.name}</p>
                <span className="text-xs text-spice-300 font-semibold">
                  {formatCurrency(featuredItem.price)}
                </span>
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-cream-100 border border-cream-300 text-center">
              <UtensilsCrossed className="w-8 h-8 text-terracotta-500 mx-auto mb-2" />
              <p className="font-serif text-lg text-espresso-900">{categoryMeta?.label}</p>
              <p className="text-xs text-espresso-600 mt-1">{categoryMeta?.subtitle}</p>
            </div>
          )}

          <Link
            href="/menu"
            className="w-full py-3 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs uppercase tracking-luxury font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <span>Open Full Interactive Menu</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {selectedDish && (
        <MenuItemModal
          dish={selectedDish}
          isOpen={!!selectedDish}
          onClose={() => setSelectedDish(null)}
          onReserve={onOpenReservation}
        />
      )}
    </section>
  );
};
