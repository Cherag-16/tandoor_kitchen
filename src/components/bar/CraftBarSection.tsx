"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wine,
  Sparkles,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Calendar,
  Clock,
  Instagram,
  GlassWater,
  Flame,
  CheckCircle2,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MagneticButton } from "@/components/common/MagneticButton";
import { allMenuItems, MenuItem } from "@/data/menuData";
import { restaurantInfo } from "@/data/restaurantInfo";

interface CraftBarSectionProps {
  onOpenReservation?: () => void;
  isStandalonePage?: boolean;
}

export const CraftBarSection: React.FC<CraftBarSectionProps> = ({
  onOpenReservation,
  isStandalonePage = false,
}) => {
  const [activeTab, setActiveTab] = useState<"all" | "cocktails" | "mocktails" | "bites">("all");
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  // Filter ONLY bar items (Cocktails, Mocktails, Bar Small Bites)
  const barItems = allMenuItems.filter(
    (item) =>
      item.category === "cocktails" ||
      item.category === "mocktails" ||
      item.subcategory === "SMALL BITES"
  );

  const filteredItems = barItems.filter((item) => {
    if (activeTab === "cocktails") return item.category === "cocktails";
    if (activeTab === "mocktails") return item.category === "mocktails" && item.subcategory !== "SMALL BITES";
    if (activeTab === "bites") return item.subcategory === "SMALL BITES";
    return true;
  });

  const barPhotos = [
    {
      title: "The Marble Cocktail Counter",
      category: "Bar Atmosphere",
      src: "/assets/gallery/PMJ06286.jpg",
      desc: "Intimate bar counter seating with bespoke Indian botanical infusions.",
    },
    {
      title: "Kesari Royale with 24K Gold",
      category: "Signature Craft",
      src: "/assets/gallery/PMJ072548.jpg",
      desc: "Small-batch gin infused with saffron and elderflower.",
    },
    {
      title: "Evening Bar Gathering",
      category: "Lounge Seating",
      src: "/assets/gallery/menu_social.jpg",
      desc: "Warm ambient glow, craft draughts, and late-night conversation.",
    },
  ];

  return (
    <section
      id="craft-bar"
      className={`relative w-full overflow-hidden ${
        isStandalonePage ? "py-12" : "py-24 sm:py-32"
      } bg-cream-50/70`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading with User's Exact Copy */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-terracotta-100/80 border border-terracotta-300/60 text-terracotta-800 text-xs font-semibold tracking-luxury uppercase mb-4 shadow-sm">
            <Wine className="w-3.5 h-3.5 text-terracotta-600" />
            <span>Evening Cocktail Bar & Lounge</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-espresso-900 font-normal tracking-tight mb-4">
            Reserve Your Seat at the Bar
          </h2>

          <p className="text-sm sm:text-base text-espresso-700 font-light leading-relaxed">
            Join us for pre-dinner aperitifs, late-night craft cocktails, or artisanal mocktail
            flights in Oakville. Walk-ins welcome at the bar counter; reservations recommended for groups.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
            <MagneticButton
              variant="terracotta"
              size="md"
              onClick={onOpenReservation}
            >
              <Calendar className="w-4 h-4 mr-1.5" />
              Reserve Bar Seat
            </MagneticButton>

            <a
              href="https://www.instagram.com/tandurkitchenandbar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cream-100 hover:bg-cream-200 border border-cream-300 text-espresso-800 text-xs uppercase tracking-luxury font-semibold transition-all shadow-sm"
            >
              <Instagram className="w-4 h-4 text-terracotta-600" />
              <span>Follow @tandurkitchenandbar</span>
            </a>
          </div>
        </div>

        {/* Bartending Video Showcase & Bar Images Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-20">
          {/* Main Bartending Video Player */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-2xl bg-espresso-900 relative aspect-[16/10] border border-cream-300 group">
            <video
              ref={videoRef}
              src="/assets/videos/tandur_tv.mp4"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className="w-full h-full object-cover"
            />

            {/* Video Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/80 via-transparent to-espresso-950/30 pointer-events-none" />

            {/* Video Controls and Caption */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white z-10">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-spice-300 font-semibold block">
                  Live Mixology Craft
                </span>
                <h4 className="font-serif text-lg font-normal text-cream-100">
                  Behind the Tandùr Marble Bar
                </h4>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={togglePlay}
                  className="p-2.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition-all"
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                </button>

                <button
                  onClick={toggleMute}
                  className="p-2.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition-all"
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Bar Ambience Photography Cards */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-serif text-2xl text-espresso-900 font-normal">
              Oakville’s Botanical Mixology Sanctuary
            </h3>
            <p className="text-xs sm:text-sm text-espresso-600 font-light leading-relaxed">
              Every cocktail is composed with intention—infusing freshly crushed cardamom, saffron syrup,
              roasted cumin mist, and seasonal botanicals into Canada’s finest spirits.
            </p>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {barPhotos.map((photo, i) => (
                <div
                  key={i}
                  className="rounded-2xl overflow-hidden relative aspect-square shadow-md border border-cream-300 group cursor-pointer"
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-espresso-950/20 group-hover:bg-espresso-950/40 transition-colors" />
                </div>
              ))}
            </div>

            <div className="pt-2 space-y-2 text-xs text-espresso-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0" />
                <span>Small-batch infusions, house-smoked bitters & edible gold</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0" />
                <span>Zero-proof artisanal mocktails crafted with fresh fruit nectars</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0" />
                <span>Bar counter open daily 12:00 PM – 10:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* BAR MENU ONLY Section */}
        <div className="mt-16 pt-12 border-t border-cream-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-[10px] uppercase tracking-widestPlus text-terracotta-600 font-semibold block mb-1">
                The Official Bar List
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-espresso-900 font-normal">
                Curated Cocktails, Mocktails & Bar Bites
              </h3>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 bg-cream-100 p-1.5 rounded-full border border-cream-300 self-start sm:self-auto">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-luxury uppercase transition-all ${
                  activeTab === "all"
                    ? "bg-terracotta-500 text-white shadow-sm"
                    : "text-espresso-700 hover:text-terracotta-600"
                }`}
              >
                All Bar ({barItems.length})
              </button>

              <button
                onClick={() => setActiveTab("cocktails")}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-luxury uppercase transition-all ${
                  activeTab === "cocktails"
                    ? "bg-terracotta-500 text-white shadow-sm"
                    : "text-espresso-700 hover:text-terracotta-600"
                }`}
              >
                Craft Cocktails
              </button>

              <button
                onClick={() => setActiveTab("mocktails")}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-luxury uppercase transition-all ${
                  activeTab === "mocktails"
                    ? "bg-terracotta-500 text-white shadow-sm"
                    : "text-espresso-700 hover:text-terracotta-600"
                }`}
              >
                Artisanal Mocktails
              </button>

              <button
                onClick={() => setActiveTab("bites")}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-luxury uppercase transition-all ${
                  activeTab === "bites"
                    ? "bg-terracotta-500 text-white shadow-sm"
                    : "text-espresso-700 hover:text-terracotta-600"
                }`}
              >
                Small Bites
              </button>
            </div>
          </div>

          {/* Bar Items Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  key={item.id}
                  className="p-6 rounded-3xl bg-cream-50 border border-cream-300 shadow-luxury flex flex-col justify-between hover:shadow-card-hover transition-all duration-300"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-serif text-lg text-espresso-900 font-medium">
                        {item.name}
                      </h4>
                      <span className="font-serif text-lg text-terracotta-700 font-semibold shrink-0">
                        ${item.price}
                      </span>
                    </div>

                    <p className="text-xs text-espresso-600 font-light leading-relaxed mb-4">
                      {item.description || "Freshly prepared at the Tandùr craft bar counter."}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-cream-200 text-[11px]">
                    <span className="text-espresso-500 uppercase tracking-widest font-medium">
                      {item.category === "cocktails"
                        ? "Craft Cocktail"
                        : item.category === "mocktails" && item.subcategory !== "SMALL BITES"
                        ? "Artisanal Mocktail"
                        : "Bar Small Bite"}
                    </span>
                    {item.featured && (
                      <span className="px-2 py-0.5 rounded-full bg-spice-100 text-spice-800 font-semibold">
                        Patron Favorite
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
