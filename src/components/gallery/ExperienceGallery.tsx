"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Play, Instagram, ArrowUpRight } from "lucide-react";
import { galleryItems, GalleryItem } from "@/data/galleryData";
import { LightboxModal } from "@/components/common/LightboxModal";
import { SectionHeading } from "@/components/common/SectionHeading";

type CategoryFilter =
  | "All"
  | "Dishes"
  | "Tandoor Flame"
  | "Bar & Cocktails"
  | "Reels & Videos"
  | "Atmosphere";

export const ExperienceGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const categories: CategoryFilter[] = [
    "All",
    "Dishes",
    "Tandoor Flame",
    "Bar & Cocktails",
    "Reels & Videos",
    "Atmosphere",
  ];

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const handleOpenLightbox = (item: GalleryItem) => {
    setSelectedItem(item);
    setIsLightboxOpen(true);
  };

  return (
    <section id="gallery" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-cream-100 rattan-pattern relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          subtitle="Visual Feast & Social Reels"
          title="The Tandùr Experience in Oakville"
          description="Live moments from our open charcoal tandoor station, craft mixology, hand-stretched stuffed kulchas, and Instagram reels."
        />

        {/* Instagram Follow Strip */}
        <div className="mt-8 max-w-2xl mx-auto bg-cream-50/90 rounded-2xl p-4 border border-cream-300 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Instagram className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-serif text-base text-espresso-900 font-medium">
                @tandurkitchenandbar
              </h5>
              <p className="text-xs text-espresso-500 font-light">
                Follow for weekly chef specials, live tandoor reels & private event stories
              </p>
            </div>
          </div>

          <a
            href="https://www.instagram.com/tandurkitchenandbar?stkn=MW9hZGdheG43anVhdg=="
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-espresso-900 hover:bg-terracotta-600 text-white text-xs font-semibold uppercase tracking-luxury shadow-sm transition-all shrink-0 hover:scale-105"
          >
            <span>Follow on Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-terracotta-600 text-white shadow-md shadow-terracotta-600/20 scale-105"
                  : "bg-cream-50 text-espresso-700 hover:bg-cream-200 border border-cream-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Gallery Grid */}
        <motion.div layout className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredItems.map((item, index) => {
              const isLarge = index === 0 || index === 5;
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className={`relative group rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-500 bg-cream-200 border border-cream-300 ${
                    isLarge ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/3] sm:aspect-square"
                  }`}
                  onClick={() => handleOpenLightbox(item)}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/85 via-espresso-950/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                  {/* Top Badge: Category or Video Tag */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-luxury font-bold bg-cream-50/95 text-terracotta-700 backdrop-blur-sm border border-cream-300/50 flex items-center gap-1 shadow-sm">
                      {item.isVideo && <Play className="w-3 h-3 fill-current text-terracotta-600" />}
                      <span>{item.category}</span>
                    </span>
                  </div>

                  {/* Center Play or Eye Icon on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-14 h-14 rounded-full bg-terracotta-600/90 text-white flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
                      {item.isVideo ? <Play className="w-6 h-6 fill-current ml-0.5" /> : <Eye className="w-6 h-6" />}
                    </div>
                  </div>

                  {/* Bottom Text */}
                  <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-serif text-lg sm:text-xl font-normal leading-snug drop-shadow-sm">
                      {item.title}
                    </h3>
                    <p className="text-xs text-cream-200 font-light line-clamp-1 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        item={selectedItem}
        items={filteredItems}
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        onSelect={(item) => setSelectedItem(item)}
      />
    </section>
  );
};
