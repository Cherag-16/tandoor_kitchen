"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Plus } from "lucide-react";
import { MenuItem } from "@/data/menuData";
import { formatCurrency } from "@/lib/utils";

interface DishCard3DProps {
  dish: MenuItem;
  onSelect?: (dish: MenuItem) => void;
}

export const DishCard3D: React.FC<DishCard3DProps> = ({ dish, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = -((y - centerY) / centerY) * 7;
    const rY = ((x - centerX) / centerX) * 7;

    setRotateX(rX);
    setRotateY(rY);

    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;
    setGlarePosition({ x: glareX, y: glareY, opacity: 0.15 });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlarePosition((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      style={{ perspective: 1200 }}
      className="w-full h-full cursor-pointer select-none"
      onClick={() => onSelect?.(dish)}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX,
          rotateY,
          scale: rotateX !== 0 ? 1.02 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative h-full flex flex-col justify-between bg-white rounded-3xl overflow-hidden border border-cream-300 shadow-luxury hover:shadow-card-hover transition-shadow duration-300"
      >
        {/* Dynamic Glare Effect */}
        <div
          className="absolute inset-0 pointer-events-none z-20 transition-opacity duration-300 rounded-3xl"
          style={{
            background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.8) 0%, transparent 60%)`,
            opacity: glarePosition.opacity,
          }}
        />

        {/* Dish Image */}
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-cream-200">
          {dish.image ? (
            <Image
              src={dish.image}
              alt={dish.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 hover:scale-108"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-cream-200 text-terracotta-400">
              <Sparkles className="w-8 h-8 opacity-40" />
            </div>
          )}

          {/* Top badges */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
            {dish.tags && dish.tags.length > 0 ? (
              <span className="px-3 py-1 rounded-full bg-cream-100/90 backdrop-blur-md border border-cream-300 text-terracotta-700 text-[10px] font-semibold tracking-luxury uppercase shadow-sm">
                {dish.tags[0]}
              </span>
            ) : <span />}

            <div className="w-9 h-9 rounded-full bg-terracotta-500 text-white flex items-center justify-center shadow-md transform hover:scale-110 transition-transform">
              <Plus className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-white">
          <div>
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="font-serif text-xl sm:text-2xl text-espresso-900 font-normal group-hover:text-terracotta-600 transition-colors">
                {dish.name}
              </h3>
              <span className="font-serif text-xl text-terracotta-600 font-semibold whitespace-nowrap">
                {formatCurrency(dish.price)}
              </span>
            </div>

            {dish.description && (
              <p className="text-espresso-600 text-xs sm:text-sm font-light leading-relaxed line-clamp-3">
                {dish.description}
              </p>
            )}
          </div>

          {/* Footer Tags */}
          {dish.tags && dish.tags.length > 1 && (
            <div className="mt-4 pt-3 border-t border-cream-200 flex flex-wrap gap-1.5">
              {dish.tags.slice(1).map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[10px] uppercase tracking-wider text-espresso-500 font-medium"
                >
                  • {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
