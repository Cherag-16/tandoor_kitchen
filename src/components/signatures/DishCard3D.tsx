"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Plus } from "lucide-react";
import { MenuItem } from "@/data/menuData";
import { imageBlurData } from "@/data/imageBlurData";
import { formatCurrency } from "@/lib/utils";

interface DishCard3DProps {
  dish: MenuItem;
  onSelect?: (dish: MenuItem) => void;
}

export const DishCard3D: React.FC<DishCard3DProps> = ({ dish, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const blur = dish.image ? imageBlurData[dish.image] : undefined;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = -((y - rect.height / 2) / (rect.height / 2)) * 5;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 5;
    setTilt({ rx, ry });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <button
      type="button"
      style={{ perspective: 1200 }}
      className="w-full h-full text-left cursor-pointer select-none group"
      onClick={() => onSelect?.(dish)}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: tilt.rx,
          rotateY: tilt.ry,
        }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className="relative h-full flex flex-col justify-between bg-cream-50 rounded-3xl overflow-hidden border border-cream-300 shadow-luxury hover:shadow-card-hover transition-shadow duration-300"
      >
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-cream-200">
          {dish.image ? (
            <Image
              src={dish.image}
              alt={dish.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              placeholder={blur ? "blur" : "empty"}
              blurDataURL={blur}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-cream-200 text-terracotta-400">
              <Sparkles className="w-8 h-8 opacity-40" />
            </div>
          )}

          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
            {dish.tags && dish.tags.length > 0 ? (
              <span className="px-3 py-1 rounded-full bg-cream-50/95 backdrop-blur-sm border border-cream-300 text-terracotta-700 text-[10px] font-semibold tracking-luxury uppercase shadow-sm">
                {dish.tags[0]}
              </span>
            ) : (
              <span />
            )}
            <span className="w-8 h-8 rounded-full bg-terracotta-600 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Plus className="w-4 h-4" />
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-white">
          <div>
            <div className="flex items-start justify-between gap-3 mb-1.5">
              <h3 className="font-serif text-xl sm:text-2xl text-espresso-900 font-normal group-hover:text-terracotta-600 transition-colors">
                {dish.name}
              </h3>
              <span className="font-serif text-xl text-terracotta-700 font-semibold whitespace-nowrap">
                {formatCurrency(dish.price)}
              </span>
            </div>

            {dish.description && (
              <p className="text-espresso-600 text-xs sm:text-sm font-light leading-relaxed line-clamp-2">
                {dish.description}
              </p>
            )}
          </div>

          {dish.tags && dish.tags.length > 1 && (
            <div className="mt-3 pt-2.5 border-t border-cream-200 flex flex-wrap gap-2">
              {dish.tags.slice(1).map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] uppercase tracking-wider text-espresso-500 font-medium"
                >
                  • {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </button>
  );
};
