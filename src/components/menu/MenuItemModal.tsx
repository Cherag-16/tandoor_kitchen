"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Sparkles, Utensils } from "lucide-react";
import { MenuItem } from "@/data/menuData";
import { formatCurrency } from "@/lib/utils";
import { MagneticButton } from "@/components/common/MagneticButton";

interface MenuItemModalProps {
  dish: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onReserve?: () => void;
}

export const MenuItemModal: React.FC<MenuItemModalProps> = ({
  dish,
  isOpen,
  onClose,
  onReserve,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen || !dish) return;
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, dish, onClose]);

  if (!dish) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-espresso-900/80 backdrop-blur-md">
          {/* Backdrop Click */}
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative max-w-2xl w-full bg-cream-50 rounded-3xl overflow-hidden shadow-2xl border border-cream-300 z-10 flex flex-col"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-cream-100/90 hover:bg-cream-100 text-espresso-900 flex items-center justify-center shadow-md transition-transform hover:scale-105"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Dish Image */}
            {dish.image && (
              <div className="relative w-full h-64 sm:h-72 bg-cream-200 overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cream-50 via-transparent to-black/20" />
              </div>
            )}

            {/* Details */}
            <div className="p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {dish.subcategory && (
                    <span className="px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-700 text-[10px] uppercase font-semibold tracking-luxury">
                      {dish.subcategory}
                    </span>
                  )}
                  {dish.tags?.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-full bg-cream-200 border border-cream-300 text-espresso-700 text-[10px] uppercase font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="font-serif text-2xl sm:text-3xl text-espresso-900 font-normal">
                    {dish.name}
                  </h3>
                  <span className="font-serif text-2xl sm:text-3xl text-terracotta-600 font-semibold whitespace-nowrap">
                    {formatCurrency(dish.price)}
                  </span>
                </div>

                {dish.description && (
                  <p className="text-espresso-700 text-sm sm:text-base font-light leading-relaxed mb-6">
                    {dish.description}
                  </p>
                )}

                <div className="p-4 rounded-2xl bg-cream-100 border border-cream-300 mb-6 flex items-start gap-3">
                  <Utensils className="w-5 h-5 text-terracotta-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-espresso-600 font-light leading-relaxed">
                    Prepared fresh to order in our charcoal tandoor oven. Dietary preferences and spice levels can be customized with your server.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between gap-4 pt-4 border-t border-cream-200">
                <button
                  onClick={onClose}
                  className="text-xs uppercase tracking-luxury text-espresso-500 hover:text-espresso-800 transition-colors"
                >
                  Back to Menu
                </button>

                {onReserve && (
                  <MagneticButton
                    variant="terracotta"
                    size="sm"
                    onClick={() => {
                      onClose();
                      onReserve();
                    }}
                  >
                    <Calendar className="w-3.5 h-3.5 mr-1.5" />
                    Reserve a Table
                  </MagneticButton>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
