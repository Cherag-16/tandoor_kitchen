"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Eye, Play, Instagram, ArrowUpRight } from "lucide-react";
import { galleryItems, GalleryItem } from "@/data/galleryData";
import { imageBlurData } from "@/data/imageBlurData";
import { SectionHeading } from "@/components/common/SectionHeading";

const LightboxModal = dynamic(
  () => import("@/components/common/LightboxModal").then((m) => m.LightboxModal),
  { ssr: false }
);

type CategoryFilter =
  | "Dishes"
  | "Bar & Cocktails"
  | "Reels & Videos"
  | "Atmosphere";

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

function GalleryCardTile({
  item,
  isLarge,
  reducedMotion,
  onSelect,
}: {
  item: GalleryItem;
  isLarge: boolean;
  reducedMotion: boolean;
  onSelect: (item: GalleryItem) => void;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const blur = imageBlurData[item.image];

  useEffect(() => {
    if (!item.isVideo || !item.videoUrl) return;
    const el = cardRef.current;
    const video = videoRef.current;
    if (!el || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && !reducedMotion) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [item.isVideo, item.videoUrl, reducedMotion]);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(item)}
      className={`text-left relative group rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 bg-cream-200 border border-cream-300 ${
        isLarge ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/3] sm:aspect-square"
      }`}
    >
      {/* Optimized Poster Image (prevents layout shift and serves reduced-motion fallback) */}
      <Image
        src={item.image}
        alt={item.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        placeholder={blur ? "blur" : "empty"}
        blurDataURL={blur}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Inline Looping Muted Video for Video Cards */}
      {item.isVideo && item.videoUrl && (
        <video
          ref={videoRef}
          src={item.videoUrl}
          poster={item.image}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 z-[1] w-full h-full object-cover"
        />
      )}

      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-espresso-950/85 via-espresso-950/20 to-transparent opacity-65 group-hover:opacity-90 transition-opacity duration-300" />

      <div className="absolute top-3.5 left-3.5 z-[3]">
        <span className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-luxury font-bold bg-cream-50/95 text-terracotta-700 border border-cream-300/60 inline-flex items-center gap-1 shadow-sm">
          {item.isVideo && <Play className="w-3 h-3 fill-current text-terracotta-600" />}
          <span>{item.category}</span>
        </span>
      </div>

      <div className="absolute inset-0 z-[3] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-12 h-12 rounded-full bg-terracotta-600/95 text-white flex items-center justify-center shadow-lg">
          {item.isVideo ? (
            <Play className="w-5 h-5 fill-current ml-0.5" />
          ) : (
            <Eye className="w-5 h-5" />
          )}
        </div>
      </div>

      <div className="absolute bottom-3.5 left-4 right-4 z-[3] text-white">
        <h3 className="font-serif text-lg sm:text-xl font-normal leading-snug">
          {item.title}
        </h3>
        <p className="text-xs text-cream-200 font-light line-clamp-1 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
          {item.description}
        </p>
      </div>
    </button>
  );
}

export const ExperienceGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("Dishes");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const categories: CategoryFilter[] = [
    "Dishes",
    "Bar & Cocktails",
    "Reels & Videos",
    "Atmosphere",
  ];

  const filteredItems = galleryItems.filter(
    (item) => item.category === activeCategory
  );

  const handleOpenLightbox = (item: GalleryItem) => {
    setSelectedItem(item);
    setIsLightboxOpen(true);
  };

  return (
    <section
      id="gallery"
      className="py-8 sm:py-11 px-4 sm:px-6 lg:px-8 bg-cream-100 rattan-pattern relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          subtitle="Visual Feast & Atmosphere"
          title="The Tandùr Experience in Oakville"
          description="Authentic photography and culinary reels from our Oakville dining room."
        />

        {/* Instagram Strip */}
        <div className="max-w-2xl mx-auto bg-cream-50/90 rounded-2xl p-3.5 border border-cream-300 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-terracotta-600 text-white flex items-center justify-center shrink-0">
              <Instagram className="w-4 h-4" />
            </div>
            <div>
              <p className="font-serif text-base text-espresso-900 font-medium leading-none">
                @tandurkitchenandbar
              </p>
              <p className="text-xs text-espresso-500 font-light mt-1">
                Follow for weekly tandoor specials &amp; dining moments
              </p>
            </div>
          </div>

          <a
            href="https://www.instagram.com/tandurkitchenandbar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-espresso-900 hover:bg-terracotta-600 text-white text-xs font-semibold uppercase tracking-luxury transition-colors shrink-0"
          >
            <span>Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Gallery media categories"
          className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar px-1 pb-2 mb-8"
        >
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={active}
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative shrink-0 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
                  active
                    ? "bg-terracotta-600 text-white shadow-sm border border-terracotta-700"
                    : "bg-cream-50 text-espresso-700 hover:bg-cream-200 border border-cream-300"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredItems.map((item, index) => (
            <GalleryCardTile
              key={item.id}
              item={item}
              isLarge={filteredItems.length > 4 && (index === 0 || index === 5)}
              reducedMotion={reducedMotion}
              onSelect={handleOpenLightbox}
            />
          ))}
        </div>
      </div>

      {isLightboxOpen && (
        <LightboxModal
          item={selectedItem}
          items={filteredItems}
          isOpen={isLightboxOpen}
          onClose={() => setIsLightboxOpen(false)}
          onSelect={(item) => setSelectedItem(item)}
        />
      )}
    </section>
  );
};
