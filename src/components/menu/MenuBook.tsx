"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Flame,
  Calendar,
  UtensilsCrossed,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { allMenuItems, MenuItem } from "@/data/menuData";
import { MenuItemModal } from "./MenuItemModal";
import { MagneticButton } from "@/components/common/MagneticButton";

interface MenuBookProps {
  onOpenReservation?: () => void;
}

export const MenuBook: React.FC<MenuBookProps> = ({ onOpenReservation }) => {
  const [currentSpread, setCurrentSpread] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [mobilePage, setMobilePage] = useState(0);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Filter menu items by category
  const vegAppetizers = allMenuItems.filter(
    (item) => item.category === "appetizers" && item.subcategory === "VEG."
  );
  const nonVegAppetizers = allMenuItems.filter(
    (item) => item.category === "appetizers" && item.subcategory === "NON VEG."
  );
  const vegMains = allMenuItems.filter(
    (item) => item.category === "mains" && item.subcategory === "VEG."
  );
  const nonVegMains = allMenuItems.filter(
    (item) => item.category === "mains" && item.subcategory === "NON VEG."
  );
  const breadsAndKulchas = allMenuItems.filter((item) => item.category === "breads");
  const biryanis = allMenuItems.filter((item) => item.category === "biryanis");
  const dessertsAndSides = allMenuItems.filter(
    (item) => item.category === "desserts"
  );
  const cocktailsAndBar = allMenuItems.filter(
    (item) => item.category === "cocktails" || item.category === "mocktails"
  );

  const categories = [
    { label: "Appetizers", spreadIndex: 0, mobileIndex: 0 },
    { label: "Clay-Oven Mains", spreadIndex: 1, mobileIndex: 2 },
    { label: "Kulchas & Breads", spreadIndex: 2, mobileIndex: 4 },
    { label: "Biryanis & Sides", spreadIndex: 3, mobileIndex: 6 },
    { label: "Desserts & Bar", spreadIndex: 4, mobileIndex: 8 },
  ];

  const totalSpreads = 5;
  const totalMobilePages = 10;

  const handleNext = () => {
    if (isMobile) {
      if (mobilePage < totalMobilePages - 1) {
        setDirection(1);
        setMobilePage((p) => p + 1);
      }
    } else {
      if (currentSpread < totalSpreads - 1) {
        setDirection(1);
        setCurrentSpread((p) => p + 1);
      }
    }
  };

  const handlePrev = () => {
    if (isMobile) {
      if (mobilePage > 0) {
        setDirection(-1);
        setMobilePage((p) => p - 1);
      }
    } else {
      if (currentSpread > 0) {
        setDirection(-1);
        setCurrentSpread((p) => p - 1);
      }
    }
  };

  const handleJump = (spreadIdx: number, mobileIdx: number) => {
    const target = isMobile ? mobileIdx : spreadIdx;
    const current = isMobile ? mobilePage : currentSpread;
    setDirection(target >= current ? 1 : -1);
    setCurrentSpread(spreadIdx);
    setMobilePage(mobileIdx);
  };

  // Dish row renderer
  const renderDishRow = (item: MenuItem) => (
    <div
      key={item.id}
      onClick={() => setSelectedDish(item)}
      className="group py-2.5 px-3 -mx-3 rounded-xl hover:bg-terracotta-50/70 transition-all cursor-pointer border-b border-cream-200/80 last:border-b-0"
    >
      <div className="flex items-baseline justify-between gap-3">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <h5 className="font-serif text-base text-espresso-900 font-medium group-hover:text-terracotta-700 transition-colors truncate">
            {item.name}
          </h5>
          {item.tags?.map((tag) => (
            <span
              key={tag}
              className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wide shrink-0 ${
                tag === "Chef Sp."
                  ? "bg-terracotta-100 text-terracotta-700"
                  : "bg-cream-200 text-espresso-600"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="dot-leader flex-1 h-[1px] hidden sm:block opacity-25" />
        <span className="font-serif text-base text-terracotta-700 font-semibold whitespace-nowrap">
          {formatCurrency(item.price)}
        </span>
      </div>
      {item.description && (
        <p className="text-xs text-espresso-600 font-light mt-0.5 leading-relaxed line-clamp-1 group-hover:line-clamp-none transition-all">
          {item.description}
        </p>
      )}
    </div>
  );

  // Single Page Component
  const renderPage = (
    title: string,
    subtitle: string,
    items: MenuItem[],
    badge?: string,
    image?: string
  ) => (
    <div className="h-full flex flex-col justify-between p-6 sm:p-8 bg-cream-50 relative overflow-hidden">
      <div>
        {/* Header */}
        <div className="border-b border-terracotta-200/60 pb-3 mb-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-luxury text-terracotta-600 font-bold block">
              {subtitle}
            </span>
            <h4 className="font-serif text-2xl text-espresso-900 font-normal">
              {title}
            </h4>
          </div>
          {badge && (
            <span className="text-[10px] uppercase tracking-luxury px-2.5 py-1 rounded-full bg-terracotta-100 text-terracotta-700 font-bold">
              {badge}
            </span>
          )}
        </div>

        {/* Dish List */}
        <div className="space-y-1">
          {items.slice(0, 7).map((dish) => renderDishRow(dish))}
        </div>
      </div>

      {/* Page Footer Note */}
      <div className="pt-4 border-t border-cream-200/80 flex items-center justify-between text-[11px] text-espresso-500 font-light">
        <span className="italic">Click any dish for photos & details</span>
        <span className="font-mono">tandùr • Oakville</span>
      </div>
    </div>
  );

  // Spreads Configuration
  const spreads = [
    {
      id: 0,
      category: "Appetizers",
      left: renderPage("Vegetarian Starters", "Clay-Oven Appetizers", vegAppetizers, "Veg"),
      right: renderPage("Tandoori Skewers", "Smoky Charcoal Kebabs", nonVegAppetizers, "Non-Veg"),
    },
    {
      id: 1,
      category: "Clay-Oven Mains",
      left: renderPage("Heritage Vegetarian", "Slow-Simmered Gravies", vegMains, "Veg"),
      right: renderPage("Clay-Oven Non-Veg", "Rich Handi Curries", nonVegMains, "Non-Veg"),
    },
    {
      id: 2,
      category: "Kulchas & Breads",
      left: renderPage("Stuffed Amritsari Kulchas", "Layered Tandoor Breads", breadsAndKulchas.filter(b => b.name.includes("Kulcha")), "Signature"),
      right: renderPage("Artisanal Naans & Rotis", "Blistered Charcoal Breads", breadsAndKulchas.filter(b => !b.name.includes("Kulcha")), "Handcrafted"),
    },
    {
      id: 3,
      category: "Biryanis & Sides",
      left: renderPage("Awadhi Dum Biryanis", "Aromatic Saffron Rice", biryanis, "Slow-Dum"),
      right: renderPage("Accompaniments & Raitas", "Cooling Spiced Sides", dessertsAndSides.filter(s => s.subcategory === "SIDES"), "Pungent & Fresh"),
    },
    {
      id: 4,
      category: "Desserts & Bar",
      left: renderPage("Heritage Desserts", "Warm Confections & Kulfis", dessertsAndSides.filter(s => s.subcategory !== "SIDES"), "Sweet Finale"),
      right: renderPage("Cocktails & Spirits", "Botanical Mixology", cocktailsAndBar, "Craft Pour"),
    },
  ];

  // Mobile Single Pages
  const mobilePages = [
    renderPage("Vegetarian Starters", "Appetizers", vegAppetizers, "Veg"),
    renderPage("Tandoori Skewers", "Appetizers", nonVegAppetizers, "Non-Veg"),
    renderPage("Heritage Vegetarian", "Mains", vegMains, "Veg"),
    renderPage("Clay-Oven Non-Veg", "Mains", nonVegMains, "Non-Veg"),
    renderPage("Amritsari Kulchas", "Tandoor Breads", breadsAndKulchas.filter(b => b.name.includes("Kulcha")), "Signature"),
    renderPage("Artisanal Naans", "Tandoor Breads", breadsAndKulchas.filter(b => !b.name.includes("Kulcha")), "Freshly Baked"),
    renderPage("Dum Biryanis", "Rice Pots", biryanis, "Slow-Dum"),
    renderPage("Accompaniments", "Raitas & Sides", dessertsAndSides.filter(s => s.subcategory === "SIDES"), "Fresh"),
    renderPage("Heritage Desserts", "Sweet Finish", dessertsAndSides.filter(s => s.subcategory !== "SIDES"), "Dessert"),
    renderPage("Craft Cocktails", "Bar Selection", cocktailsAndBar, "Bar"),
  ];

  // 3D Page Turn Animation Variants
  const pageTurnVariants = {
    enter: (dir: number) => ({
      rotateY: dir > 0 ? 80 : -80,
      opacity: 0.1,
      scale: 0.98,
      transition: {
        duration: 0.55,
        ease: [0.25, 1, 0.5, 1],
      },
    }),
    center: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.55,
        ease: [0.25, 1, 0.5, 1],
      },
    },
    exit: (dir: number) => ({
      rotateY: dir > 0 ? -80 : 80,
      opacity: 0.1,
      scale: 0.98,
      transition: {
        duration: 0.5,
        ease: [0.25, 1, 0.5, 1],
      },
    }),
  };

  return (
    <section id="menu" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative">
      {/* Anchor bookmark support for both #menu and #menu-book */}
      <div id="menu-book" className="absolute -top-24 left-0" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream-50 border border-terracotta-400/30 text-terracotta-700 text-xs font-semibold uppercase tracking-widestPlus mb-4">
          <UtensilsCrossed className="w-3.5 h-3.5 text-terracotta-600" />
          <span>Curated Culinary Selection</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl text-espresso-900 font-normal mb-3">
          Our Dining Menu
        </h2>
        <p className="text-espresso-600 text-sm sm:text-base font-light leading-relaxed">
          Crafted over live hardwood charcoal at 900°F. Hand-stretched stuffed kulchas, succulent charred tikkas, and heirloom slow-dum biryanis in Oakville.
        </p>
      </div>

      {/* Clean Category Selector Tabs */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-8 scrollbar-none no-scrollbar">
        {categories.map((cat, idx) => {
          const isActive = isMobile
            ? Math.floor(mobilePage / 2) === idx
            : currentSpread === idx;

          return (
            <button
              key={cat.label}
              onClick={() => handleJump(cat.spreadIndex, cat.mobileIndex)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-luxury transition-all duration-300 whitespace-nowrap ${
                isActive
                  ? "bg-terracotta-600 text-white shadow-md shadow-terracotta-600/25 scale-105"
                  : "bg-cream-50 text-espresso-700 hover:bg-cream-200 border border-cream-300"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* --- DESKTOP 3D TWO-PAGE SPREAD --- */}
      <div className="hidden lg:block relative max-w-5xl mx-auto [perspective:2200px] select-none">
        {/* Outer Menu Book Binding */}
        <div className="relative p-3 bg-gradient-to-r from-espresso-900 via-espresso-850 to-espresso-900 rounded-[2.5rem] shadow-2xl border-2 border-terracotta-700/30">
          {/* Spine Depth Shadow */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6 bg-gradient-to-r from-espresso-950 via-terracotta-900/60 to-espresso-950 z-30 pointer-events-none rounded-sm shadow-inner" />

          {/* Animated Turning Spreads */}
          <div className="min-h-[580px] rounded-[2rem] overflow-hidden bg-cream-50 shadow-inner relative [transform-style:preserve-3d]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`spread-${currentSpread}`}
                custom={direction}
                variants={pageTurnVariants}
                initial="enter"
                animate="center"
                exit="exit"
                style={{
                  transformOrigin: direction > 0 ? "left center" : "right center",
                }}
                className="grid grid-cols-2 h-full w-full absolute inset-0"
              >
                {/* Left Page */}
                <div className="border-r border-cream-300/80 h-full overflow-hidden">
                  {spreads[currentSpread].left}
                </div>

                {/* Right Page */}
                <div className="h-full overflow-hidden">
                  {spreads[currentSpread].right}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Tactile Page Turn Controls */}
        <div className="mt-8 flex items-center justify-between px-2">
          <button
            onClick={handlePrev}
            disabled={currentSpread === 0}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cream-50 hover:bg-cream-200 text-espresso-900 border border-cream-300 text-xs font-semibold uppercase tracking-luxury disabled:opacity-30 disabled:pointer-events-none shadow-sm transition-all hover:-translate-x-0.5"
          >
            <ChevronLeft className="w-4 h-4 text-terracotta-600" />
            <span>Previous Page</span>
          </button>

          {/* Page Counter */}
          <div className="flex items-center gap-3 text-xs text-espresso-600 font-medium tracking-luxury uppercase">
            <span>Pages {currentSpread * 2 + 1} &ndash; {currentSpread * 2 + 2} of {totalSpreads * 2}</span>
            <div className="flex gap-1.5">
              {spreads.map((s, idx) => (
                <div
                  key={s.id}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentSpread ? "w-6 bg-terracotta-600" : "bg-cream-300"
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            onClick={handleNext}
            disabled={currentSpread === totalSpreads - 1}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cream-50 hover:bg-cream-200 text-espresso-900 border border-cream-300 text-xs font-semibold uppercase tracking-luxury disabled:opacity-30 disabled:pointer-events-none shadow-sm transition-all hover:translate-x-0.5"
          >
            <span>Next Page</span>
            <ChevronRight className="w-4 h-4 text-terracotta-600" />
          </button>
        </div>
      </div>

      {/* --- MOBILE RESPONSIVE PAGE VIEW --- */}
      <div className="lg:hidden relative [perspective:1800px]">
        <div className="rounded-3xl overflow-hidden bg-cream-50 border border-cream-300 shadow-xl min-h-[520px] relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`mobile-${mobilePage}`}
              custom={direction}
              variants={pageTurnVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full h-full"
            >
              {mobilePages[mobilePage]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Page Controls */}
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={handlePrev}
            disabled={mobilePage === 0}
            className="p-3 rounded-full bg-cream-50 text-espresso-900 border border-cream-300 disabled:opacity-30 shadow-sm"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-xs font-semibold uppercase tracking-luxury text-espresso-600">
            Page {mobilePage + 1} of {totalMobilePages}
          </span>

          <button
            onClick={handleNext}
            disabled={mobilePage === totalMobilePages - 1}
            className="p-3 rounded-full bg-cream-50 text-espresso-900 border border-cream-300 disabled:opacity-30 shadow-sm"
            aria-label="Next page"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Dish Popover Modal */}
      <MenuItemModal
        dish={selectedDish}
        isOpen={!!selectedDish}
        onClose={() => setSelectedDish(null)}
        onReserve={onOpenReservation}
      />
    </section>
  );
};
