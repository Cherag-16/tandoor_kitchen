"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Sparkles,
  LayoutGrid,
  List,
  Wine,
  AlertCircle,
  ChefHat,
  X,
} from "lucide-react";
import {
  kitchenMenuItems as staticKitchenItems,
  kitchenCategories as staticKitchenCategories,
  MenuCategory,
  MenuItem,
  DietaryTag,
} from "@/data/menuData";
import { restaurantInfo } from "@/data/restaurantInfo";
import { formatCurrency } from "@/lib/utils";
import { imageBlurData } from "@/data/imageBlurData";
import { MenuItemModal } from "./MenuItemModal";
import { trackEvent } from "@/lib/analytics";

type DietaryFilter = "all" | "veg" | "non-veg" | DietaryTag;

export const KitchenMenuExperience: React.FC = () => {
  const [items, setItems] = useState<MenuItem[]>(staticKitchenItems);
  const [activeCategory, setActiveCategory] = useState<"all" | MenuCategory>("all");
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"visual" | "compact">("visual");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [spotlightDish, setSpotlightDish] = useState<MenuItem | null>(
    staticKitchenItems.find((i) => i.image) || null
  );

  useEffect(() => {
    trackEvent("menu_view", { domain: "kitchen" });
    // Responsive mobile preference: compact view by default on small viewports
    if (typeof window !== "undefined" && window.innerWidth < 640) {
      requestAnimationFrame(() => setViewMode("compact"));
    }

    let cancelled = false;
    fetch("/api/menu?domain=kitchen")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data?.items?.length) {
          setItems(data.items);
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
      if (item.domain !== "kitchen" || item.available === false) return false;
      if (activeCategory !== "all" && item.category !== activeCategory) return false;

      if (dietaryFilter === "veg" && item.dietaryType !== "veg") return false;
      if (dietaryFilter === "non-veg" && item.dietaryType !== "non-veg") return false;
      if (
        dietaryFilter !== "all" &&
        dietaryFilter !== "veg" &&
        dietaryFilter !== "non-veg" &&
        !item.tags?.includes(dietaryFilter)
      ) {
        return false;
      }

      if (q) {
        const hay = `${item.name} ${item.description || ""} ${item.subcategory || ""} ${(item.tags || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, activeCategory, dietaryFilter, searchQuery]);

  const groupedSections = useMemo(() => {
    return staticKitchenCategories
      .map((cat) => ({
        meta: cat,
        dishes: filteredItems.filter((i) => i.category === cat.id),
      }))
      .filter((sec) => sec.dishes.length > 0);
  }, [filteredItems]);

  const handleSelectDish = (dish: MenuItem) => {
    setSelectedDish(dish);
    if (dish.image) setSpotlightDish(dish);
    trackEvent("menu_item_click", { item_id: dish.id, category: dish.category });
  };

  const filterChips: { id: DietaryFilter; label: string }[] = [
    { id: "all", label: "All Dishes" },
    { id: "veg", label: "Vegetarian" },
    { id: "non-veg", label: "Non-Veg" },
    { id: "Chef Sp.", label: "Chef's Special" },
    { id: "Vegan", label: "Vegan" },
    { id: "Gluten-free", label: "Gluten-Free" },
    { id: "Nut-free", label: "Nut-Free" },
  ];

  return (
    <div className="w-full">
      {/* Sticky Filter & Category Navigation Rail */}
      <div className="sticky top-[56px] sm:top-[64px] z-30 bg-cream-100/95 backdrop-blur-xl border-y border-cream-300 py-3 sm:py-3.5 mb-8 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Category Rail */}
            <div
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
              role="tablist"
              aria-label="Kitchen menu categories"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "all"}
                onClick={() => setActiveCategory("all")}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${activeCategory === "all"
                  ? "bg-terracotta-600 text-white shadow-sm"
                  : "bg-cream-50 text-espresso-700 border border-cream-300 hover:border-terracotta-400"
                  }`}
              >
                All ({items.filter((i) => i.domain === "kitchen").length})
              </button>
              {staticKitchenCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${activeCategory === cat.id
                    ? "bg-terracotta-600 text-white shadow-sm"
                    : "bg-cream-50 text-espresso-700 border border-cream-300 hover:border-terracotta-400"
                    }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search & Visual/Compact Switcher */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-2.5 shrink-0 w-full lg:w-auto">
              <div className="relative flex-1 min-w-0 sm:w-56">
                <Search className="w-3.5 h-3.5 text-espresso-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes, kulcha..."
                  aria-label="Search Kitchen menu"
                  className="w-full pl-8 pr-7 py-1.5 rounded-full bg-cream-50 border border-cream-300 text-xs text-espresso-900 placeholder:text-espresso-400 focus:outline-none focus:border-terracotta-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-espresso-400 hover:text-espresso-800"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div
                className="inline-flex items-center p-0.5 rounded-full bg-cream-50 border border-cream-300"
                role="group"
                aria-label="Menu view mode"
              >
                <button
                  type="button"
                  onClick={() => setViewMode("visual")}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${viewMode === "visual"
                    ? "bg-espresso-900 text-cream-50"
                    : "text-espresso-600 hover:text-espresso-900"
                    }`}
                  aria-pressed={viewMode === "visual"}
                >
                  <LayoutGrid className="w-3 h-3" />
                  <span className="hidden sm:inline">Visual</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("compact")}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${viewMode === "compact"
                    ? "bg-espresso-900 text-cream-50"
                    : "text-espresso-600 hover:text-espresso-900"
                    }`}
                  aria-pressed={viewMode === "compact"}
                >
                  <List className="w-3 h-3" />
                  <span className="hidden sm:inline">Compact</span>
                </button>
              </div>
            </div>
          </div>

          {/* Dietary Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {filterChips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setDietaryFilter(chip.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${dietaryFilter === chip.id
                  ? "bg-spice-500 text-white"
                  : "bg-cream-50/90 text-espresso-700 border border-cream-300 hover:bg-cream-200"
                  }`}
              >
                {chip.label}
              </button>
            ))}
            <Link
              href="/bar/menu"
              className="ml-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bar-obsidian text-bar-brass text-[11px] font-semibold whitespace-nowrap hover:bg-bar-espresso transition-colors shrink-0"
            >
              <Wine className="w-3 h-3" />
              <span>Drinks &amp; Spirits →</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Empty Search Result */}
      {groupedSections.length === 0 ? (
        <div className="py-16 text-center rounded-3xl bg-cream-50 border border-cream-300 max-w-xl mx-auto">
          <p className="font-serif text-2xl text-espresso-900 mb-2">
            No matching dishes found
          </p>
          <p className="text-xs text-espresso-600 mb-4">
            Try clearing your dietary filters or searching a different keyword.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setDietaryFilter("all");
              setSearchQuery("");
            }}
            className="px-5 py-2 rounded-full bg-terracotta-600 text-white text-xs uppercase tracking-luxury font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Menu Editorial Column */}
          <div className={viewMode === "visual" ? "lg:col-span-8 space-y-8 sm:space-y-10" : "lg:col-span-12 space-y-8"}>
            {groupedSections.map(({ meta, dishes }) => {
              const vegDishes = dishes.filter((d) => d.subcategory === "VEG.");
              const nonVegDishes = dishes.filter((d) => d.subcategory === "NON VEG.");
              const kulchaDishes = dishes.filter((d) => d.subcategory === "KULCHA");
              const naanDishes = dishes.filter((d) => d.subcategory === "NAAN/ROTI");
              const mocktailDrinks = dishes.filter((d) => d.subcategory === "MOCKTAILS");
              const softDrinks = dishes.filter((d) => d.subcategory === "SOFT DRINKS");
              const hasSubgroups =
                vegDishes.length > 0 && nonVegDishes.length > 0
                  ? [
                    { label: "Vegetarian", items: vegDishes },
                    { label: "Non-Vegetarian", items: nonVegDishes },
                  ]
                  : kulchaDishes.length > 0 || naanDishes.length > 0
                    ? [
                      ...(kulchaDishes.length
                        ? [{ label: "Amritsari Kulchas", items: kulchaDishes }]
                        : []),
                      ...(naanDishes.length
                        ? [{ label: "Naan, Roti & Paratha", items: naanDishes }]
                        : []),
                    ]
                    : mocktailDrinks.length > 0 || softDrinks.length > 0
                      ? [
                        ...(mocktailDrinks.length
                          ? [{ label: "Mocktails & Shakes", items: mocktailDrinks }]
                          : []),
                        ...(softDrinks.length
                          ? [{ label: "Pop & Water", items: softDrinks }]
                          : []),
                      ]
                      : [{ label: "", items: dishes }];

              return (
                <section
                  key={meta.id}
                  id={`course-${meta.id}`}
                  className="scroll-mt-40"
                >
                  {/* Course Chapter Header */}
                  <div className="border-b border-spice-400/50 pb-3 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <div>
                      <span className="text-[11px] uppercase tracking-widestPlus text-terracotta-600 font-semibold block">
                        {meta.subtitle}
                      </span>
                      <h2 className="font-serif text-3xl sm:text-4xl text-espresso-900 font-normal">
                        {meta.label}
                      </h2>
                    </div>
                    {meta.note && (
                      <span className="text-xs italic font-serif text-terracotta-700">
                        {meta.note}
                      </span>
                    )}
                  </div>

                  <div className="space-y-8">
                    {hasSubgroups.map((grp) => (
                      <div key={grp.label || meta.id}>
                        {grp.label && (
                          <h3 className="text-xs uppercase tracking-widestPlus font-bold text-espresso-700 mb-4 flex items-center gap-3">
                            <span>{grp.label}</span>
                            <span className="flex-1 h-[1px] bg-cream-300" />
                          </h3>
                        )}

                        {viewMode === "visual" ? (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {grp.items.map((dish) => {
                              const blur = dish.image ? imageBlurData[dish.image] : undefined;
                              return (
                                <button
                                  type="button"
                                  key={dish.id}
                                  onClick={() => handleSelectDish(dish)}
                                  onMouseEnter={() => dish.image && setSpotlightDish(dish)}
                                  className="text-left group rounded-2xl bg-cream-50 border border-cream-300/90 hover:border-terracotta-400 hover:shadow-luxury transition-all overflow-hidden flex flex-col"
                                >
                                  {dish.image && (
                                    <div className="relative w-full aspect-[16/10] bg-cream-200 overflow-hidden">
                                      <Image
                                        src={dish.image}
                                        alt={dish.name}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                                        placeholder={blur ? "blur" : "empty"}
                                        blurDataURL={blur}
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                      />
                                      <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/40 via-transparent to-transparent" />
                                      {dish.tags?.includes("Chef Sp.") && (
                                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-cream-50/95 text-terracotta-700 text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1">
                                          <Sparkles className="w-2.5 h-2.5" /> Chef Sp.
                                        </span>
                                      )}
                                    </div>
                                  )}

                                  <div className="p-4 flex-1 flex flex-col justify-between w-full">
                                    <div>
                                      <div className="flex items-baseline justify-between gap-2 mb-1">
                                        <h4 className="font-serif text-lg text-espresso-900 font-medium group-hover:text-terracotta-700 transition-colors">
                                          {dish.name}
                                        </h4>
                                        <span className="font-serif text-lg text-terracotta-700 font-semibold shrink-0">
                                          {formatCurrency(dish.price)}
                                        </span>
                                      </div>
                                      {dish.description && (
                                        <p className="text-xs text-espresso-600 font-light leading-relaxed line-clamp-2">
                                          {dish.description}
                                        </p>
                                      )}
                                    </div>

                                    {dish.tags && dish.tags.length > 0 && (
                                      <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-cream-200/80">
                                        {dish.tags.map((tag) => (
                                          <span
                                            key={tag}
                                            className="text-[10px] px-2 py-0.5 rounded-full bg-cream-200/80 text-espresso-700 font-medium"
                                          >
                                            {tag}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          /* Compact Sommelier Broadsheet Listing */
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 bg-cream-50 rounded-3xl p-5 sm:p-6 border border-cream-300 shadow-sm">
                            {grp.items.map((dish) => (
                              <button
                                type="button"
                                key={dish.id}
                                onClick={() => handleSelectDish(dish)}
                                className="text-left group py-2.5 border-b border-cream-200/80 last:border-b-0 hover:bg-terracotta-50/40 px-2 -mx-2 rounded-xl transition-colors"
                              >
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="font-serif text-base sm:text-lg text-espresso-900 font-medium group-hover:text-terracotta-700 transition-colors">
                                    {dish.name}
                                  </span>
                                  <span className="dot-leader flex-1 h-[1px] opacity-30 hidden sm:block" />
                                  <span className="font-serif text-base sm:text-lg text-terracotta-700 font-semibold shrink-0">
                                    {formatCurrency(dish.price)}
                                  </span>
                                </div>
                                {dish.description && (
                                  <p className="text-xs text-espresso-600 font-light leading-relaxed mt-0.5">
                                    {dish.description}
                                  </p>
                                )}
                                {dish.tags && dish.tags.length > 0 && (
                                  <div className="flex flex-wrap gap-1 mt-1.5">
                                    {dish.tags.map((tag) => (
                                      <span
                                        key={tag}
                                        className="text-[10px] px-1.5 py-0.5 rounded bg-cream-200/70 text-espresso-700 font-medium"
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Sticky Sommelier Arch Dish Spotlight (Desktop Visual Mode) */}
          {viewMode === "visual" && spotlightDish && spotlightDish.image && (
            <aside className="hidden lg:block lg:col-span-4 sticky top-40">
              <div className="p-5 rounded-3xl bg-cream-50 border border-spice-400/35 shadow-luxury">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] uppercase tracking-widestPlus text-terracotta-600 font-bold flex items-center gap-1.5">
                    <ChefHat className="w-3.5 h-3.5" />
                    Dish Spotlight
                  </span>
                  <span className="font-serif text-lg font-semibold text-terracotta-700">
                    {formatCurrency(spotlightDish.price)}
                  </span>
                </div>

                <div className="relative aspect-[4/5] w-full rounded-t-full rounded-b-2xl overflow-hidden border-2 border-spice-400/40 bg-cream-200 mb-4">
                  <Image
                    src={spotlightDish.image}
                    alt={spotlightDish.name}
                    fill
                    sizes="380px"
                    placeholder={imageBlurData[spotlightDish.image] ? "blur" : "empty"}
                    blurDataURL={imageBlurData[spotlightDish.image]}
                    className="object-cover"
                  />
                </div>

                <h3 className="font-serif text-2xl text-espresso-900 font-normal mb-1.5">
                  {spotlightDish.name}
                </h3>
                {spotlightDish.description && (
                  <p className="text-xs text-espresso-600 font-light leading-relaxed mb-4">
                    {spotlightDish.description}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedDish(spotlightDish)}
                  className="w-full py-2.5 rounded-full bg-espresso-900 hover:bg-terracotta-600 text-white text-[11px] uppercase tracking-luxury font-semibold transition-colors"
                >
                  View Dish Details
                </button>
              </div>
            </aside>
          )}
        </div>
      )}

      {/* Official Print Menu Allergy Disclaimer */}
      <div className="mt-12 p-5 rounded-2xl bg-cream-50 border border-cream-300 flex items-start gap-3 max-w-3xl mx-auto text-xs text-espresso-700">
        <AlertCircle className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          {restaurantInfo.allergenNotice}
        </p>
      </div>

      <MenuItemModal
        dish={selectedDish}
        isOpen={!!selectedDish}
        onClose={() => setSelectedDish(null)}
      />
    </div>
  );
};
