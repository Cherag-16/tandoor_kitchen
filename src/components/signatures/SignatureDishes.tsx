"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, Flame } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DishCard3D } from "./DishCard3D";
import { kitchenMenuItems, MenuItem } from "@/data/menuData";
import { restaurantInfo } from "@/data/restaurantInfo";

const MenuItemModal = dynamic(
  () => import("@/components/menu/MenuItemModal").then((m) => m.MenuItemModal),
  { ssr: false }
);

export const SignatureDishes: React.FC = () => {
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const signatureDishes = kitchenMenuItems
    .filter((item) => item.featured && item.image)
    .slice(0, 6);

  return (
    <section
      id="signatures"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
    >
      {/* Culinary Philosophy Intro Strip */}
      <div className="max-w-3xl mx-auto text-center mb-10 pb-8 border-b border-cream-300/80">
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widestPlus text-terracotta-600 font-semibold mb-2">
          <Flame className="w-3.5 h-3.5" />
          Culinary Philosophy
        </span>
        <p className="font-serif italic text-xl sm:text-2xl text-espresso-900 leading-snug mb-2">
          &ldquo;{restaurantInfo.story.quote}&rdquo;
        </p>
        <p className="text-xs sm:text-sm text-espresso-600 font-light">
          {restaurantInfo.shortDescription}
        </p>
      </div>

      <SectionHeading
        subtitle="Clay-Oven Mastery"
        title="Chef's Signatures"
        description="Every dish celebrates live-charcoal tandoor craft, stone-ground spices, and timeless recipes."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {signatureDishes.map((dish) => (
          <DishCard3D
            key={dish.id}
            dish={dish}
            onSelect={(item) => setSelectedDish(item)}
          />
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cream-50 hover:bg-cream-200 border border-terracotta-400/40 text-terracotta-700 text-xs uppercase tracking-luxury font-semibold transition-all"
        >
          <span>View Full {kitchenMenuItems.length}-Item Kitchen Menu</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {selectedDish && (
        <MenuItemModal
          dish={selectedDish}
          isOpen={!!selectedDish}
          onClose={() => setSelectedDish(null)}
        />
      )}
    </section>
  );
};
