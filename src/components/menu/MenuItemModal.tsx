"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Utensils, Wine, Sparkles } from "lucide-react";
import { MenuItem } from "@/data/menuData";
import { formatCurrency } from "@/lib/utils";
import { imageBlurData } from "@/data/imageBlurData";
import { restaurantInfo } from "@/data/restaurantInfo";
import { useBooking } from "@/components/providers/BookingProvider";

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
  const { openReservation } = useBooking();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen || !dish) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      prevFocus?.focus?.();
    };
  }, [isOpen, dish, onClose]);

  if (!dish) return null;

  const isBar = dish.domain === "bar";
  const blur = dish.image ? imageBlurData[dish.image] : undefined;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-espresso-950/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="menu-item-modal-title"
        >
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25 }}
            className={`relative max-w-xl w-full rounded-3xl overflow-hidden shadow-2xl border z-10 flex flex-col max-h-[90vh] overflow-y-auto ${isBar
              ? "bg-bar-espresso border-bar-brass/30 text-bar-parchment"
              : "bg-cream-50 border-cream-300 text-espresso-900"
              }`}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className={`absolute top-4 right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-transform hover:scale-105 ${isBar
                ? "bg-bar-obsidian/90 text-bar-parchment border border-bar-brass/30"
                : "bg-cream-100/95 text-espresso-900 border border-cream-300"
                }`}
              aria-label="Close dish details"
            >
              <X className="w-4 h-4" />
            </button>

            {dish.image ? (
              <div
                className={`relative w-full overflow-hidden shrink-0 ${
                  dish.domain === "bar" &&
                  (dish.category === "spirits" ||
                    (dish.category === "beer-wine" && !dish.image.includes("draught")))
                    ? "h-72 sm:h-80 bg-bar-obsidian"
                    : "h-64 sm:h-72 bg-espresso-900"
                }`}
              >
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  placeholder={blur ? "blur" : "empty"}
                  blurDataURL={blur}
                  className={
                    dish.domain === "bar" &&
                    (dish.category === "spirits" ||
                      (dish.category === "beer-wine" && !dish.image.includes("draught")))
                      ? "object-contain p-3"
                      : "object-cover"
                  }
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t via-transparent to-black/20 pointer-events-none ${
                    isBar ? "from-bar-espresso" : "from-cream-50"
                  }`}
                />
              </div>
            ) : isBar ? (
              <div className="relative w-full h-44 bg-bar-obsidian overflow-hidden shrink-0 flex flex-col items-center justify-center border-b border-bar-brass/20">
                <Image
                  src="/assets/bar/tandur-bar-crest-shelves.webp"
                  alt=""
                  fill
                  sizes="600px"
                  className="object-cover opacity-25"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bar-espresso via-bar-obsidian/65 to-bar-obsidian/80" />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="relative w-14 h-16 mb-1.5 opacity-90">
                    <Image
                      src="/assets/branding/tandur_logo_light.png"
                      alt=""
                      fill
                      sizes="64px"
                      className="object-contain"
                    />
                  </div>
                  <span className="text-[10px] uppercase tracking-widestPlus text-bar-amber font-semibold">
                    Tandùr Bar &amp; Lounge Selection
                  </span>
                </div>
              </div>
            ) : null}

            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3 pr-8">
                  {dish.subcategory && (
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] uppercase font-semibold tracking-luxury ${isBar
                        ? "bg-bar-brass/20 text-bar-brass border border-bar-brass/30"
                        : "bg-terracotta-100 text-terracotta-700"
                        }`}
                    >
                      {dish.subcategory}
                    </span>
                  )}
                  {dish.tags?.map((tag) => (
                    <span
                      key={tag}
                      className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-medium border flex items-center gap-1 ${isBar
                        ? "bg-bar-obsidian border-bar-brass/20 text-bar-muted"
                        : "bg-cream-200 border-cream-300 text-espresso-700"
                        }`}
                    >
                      {tag === "Chef Sp." && <Sparkles className="w-2.5 h-2.5" />}
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3
                    id="menu-item-modal-title"
                    className="font-serif text-2xl sm:text-3xl font-normal"
                  >
                    {dish.name}
                  </h3>
                  {!dish.variants?.length && (
                    <span
                      className={`font-serif text-2xl sm:text-3xl font-semibold whitespace-nowrap ${isBar ? "text-bar-brass" : "text-terracotta-600"
                        }`}
                    >
                      {formatCurrency(dish.price)}
                    </span>
                  )}
                </div>

                {dish.variants && dish.variants.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {dish.variants.map((v) => (
                      <div
                        key={v.label}
                        className={`px-3 py-1.5 rounded-xl border text-xs ${isBar
                          ? "bg-bar-obsidian border-bar-brass/30 text-bar-parchment"
                          : "bg-cream-100 border-cream-300 text-espresso-900"
                          }`}
                      >
                        <span className="opacity-75 mr-1.5">{v.label}:</span>
                        <strong className={isBar ? "text-bar-brass" : "text-terracotta-700"}>
                          {formatCurrency(v.price)}
                        </strong>
                      </div>
                    ))}
                  </div>
                )}

                {dish.description && (
                  <p
                    className={`text-sm sm:text-base font-light leading-relaxed ${isBar ? "text-bar-muted" : "text-espresso-700"
                      }`}
                  >
                    {dish.description}
                  </p>
                )}
              </div>

              <div
                className={`p-4 rounded-2xl border flex items-start gap-3 ${isBar
                  ? "bg-bar-obsidian/80 border-bar-brass/20 text-bar-muted"
                  : "bg-cream-100 border-cream-300 text-espresso-600"
                  }`}
              >
                {isBar ? (
                  <Wine className="w-4 h-4 text-bar-brass shrink-0 mt-0.5" />
                ) : (
                  <Utensils className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                )}
                <p className="text-xs font-light leading-relaxed">
                  {isBar ? restaurantInfo.responsibleDrinkingNotice : restaurantInfo.allergenNotice}
                </p>
              </div>

              <div
                className={`flex items-center justify-between gap-4 pt-4 border-t ${isBar ? "border-bar-brass/20" : "border-cream-200"
                  }`}
              >
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs uppercase tracking-luxury opacity-75 hover:opacity-100 transition-opacity"
                >
                  Back to Menu
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    if (onReserve) onReserve();
                    else openReservation(isBar ? "bar" : "kitchen");
                  }}
                  className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs uppercase tracking-luxury font-semibold transition-all ${isBar
                    ? "bg-bar-brass text-bar-obsidian hover:bg-bar-amber"
                    : "bg-terracotta-600 text-white hover:bg-terracotta-700"
                    }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{isBar ? "Reserve Bar Seat" : "Reserve Table"}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
