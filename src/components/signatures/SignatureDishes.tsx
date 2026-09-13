"use client";

import React, { useState } from "react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DishCard3D } from "./DishCard3D";
import { allMenuItems, MenuItem } from "@/data/menuData";
import { MenuItemModal } from "@/components/menu/MenuItemModal";

export const SignatureDishes: React.FC = () => {
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  // Filter top signature dishes with images
  const signatureDishes = allMenuItems
    .filter((item) => item.featured && item.image)
    .slice(0, 6);

  return (
    <section id="signatures" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative">
      <SectionHeading
        subtitle="Clay-Oven Mastery"
        title="Chef's Signatures"
        description="Every dish is a tribute to live-charcoal tandoor technique, stone-ground heirloom spices, and generational recipes."
      />

      {/* 3D Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
        {signatureDishes.map((dish) => (
          <DishCard3D
            key={dish.id}
            dish={dish}
            onSelect={(item) => setSelectedDish(item)}
          />
        ))}
      </div>

      {/* Detail Popover Modal */}
      <MenuItemModal
        dish={selectedDish}
        isOpen={!!selectedDish}
        onClose={() => setSelectedDish(null)}
      />
    </section>
  );
};
