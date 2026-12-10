"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Instagram, Play } from "lucide-react";
import { GalleryItem } from "@/data/galleryData";

interface LightboxModalProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  isOpen: boolean;
  onClose: () => void;
  onSelect: (item: GalleryItem) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  items,
  isOpen,
  onClose,
  onSelect,
}) => {
  const currentIndex = item ? items.findIndex((i) => i.id === item.id) : -1;

  const handlePrev = () => {
    if (!item || items.length === 0) return;
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onSelect(items[prevIndex]);
  };

  const handleNext = () => {
    if (!item || items.length === 0) return;
    const nextIndex = (currentIndex + 1) % items.length;
    onSelect(items[nextIndex]);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen || !item) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        const prevIndex = (currentIndex - 1 + items.length) % items.length;
        onSelect(items[prevIndex]);
      }
      if (e.key === "ArrowRight") {
        const nextIndex = (currentIndex + 1) % items.length;
        onSelect(items[nextIndex]);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, item, currentIndex, items, onClose, onSelect]);

  if (!item) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-espresso-950/90 backdrop-blur-md">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-6 sm:right-6 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-cream-100/90 hover:bg-cream-100 text-espresso-900 flex items-center justify-center shadow-lg transition-transform hover:scale-105"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-2 sm:left-8 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-cream-100/80 hover:bg-cream-100 text-espresso-900 flex items-center justify-center shadow-lg transition-transform hover:scale-105"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-2 sm:right-8 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-cream-100/80 hover:bg-cream-100 text-espresso-900 flex items-center justify-center shadow-lg transition-transform hover:scale-105"
            aria-label="Next photo"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Main Card */}
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-4xl w-full max-h-[90svh] bg-cream-50 rounded-3xl overflow-y-auto shadow-2xl border border-cream-200 flex flex-col"
          >
            <div className="relative w-full h-[46svh] sm:h-[65vh] shrink-0 bg-espresso-950 flex items-center justify-center">
              {item.isVideo && item.videoUrl ? (
                <video
                  controls
                  autoPlay
                  playsInline
                  loop
                  src={item.videoUrl}
                  poster={item.image}
                  className="w-full h-full object-contain max-h-[65vh]"
                />
              ) : (
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  priority
                  className="object-contain"
                  sizes="(max-width: 1200px) 100vw, 1200px"
                />
              )}
            </div>
            <div className="p-6 sm:p-8 bg-cream-100 border-t border-cream-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase tracking-luxury text-terracotta-600 font-semibold mb-1 block flex items-center gap-1.5">
                  {item.isVideo ? <Play className="w-3.5 h-3.5 fill-current" /> : null}
                  <span>{item.category}</span>
                </span>
                <h3 className="font-serif text-2xl text-espresso-900 font-normal">
                  {item.title}
                </h3>
                <p className="text-espresso-600 text-xs sm:text-sm font-light mt-1 max-w-xl">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center gap-4 self-end sm:self-center">
                <a
                  href="https://www.instagram.com/tandurkitchenandbar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cream-200 hover:bg-cream-300 text-espresso-800 text-xs font-medium border border-cream-300 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-terracotta-600" />
                  <span>@tandurkitchenandbar</span>
                </a>

                <span className="text-xs text-espresso-500 whitespace-nowrap font-medium">
                  {currentIndex + 1} of {items.length}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
