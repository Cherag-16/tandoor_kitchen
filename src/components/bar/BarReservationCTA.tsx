"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, MapPin, Sparkles, ArrowRight } from "lucide-react";
import { useBooking } from "@/components/providers/BookingProvider";
import { restaurantInfo } from "@/data/restaurantInfo";
import { imageBlurData } from "@/data/imageBlurData";

export const BarReservationCTA: React.FC = () => {
  const { openReservation } = useBooking();

  return (
    <section
      id="lounge-experience"
      className="relative py-10 sm:py-14 bg-bar-obsidian text-bar-parchment border-t border-bar-brass/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl overflow-hidden bg-bar-espresso border border-bar-brass/30 shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Dual Full-Frame Lounge Visuals: PMJ02156 Illuminated Bar + PMJ07284 Happy Hour & Bar Menu */}
          <div className="lg:col-span-7 p-4 sm:p-6 bg-bar-obsidian/45 border-b lg:border-b-0 lg:border-r border-bar-brass/20 flex items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <div className="relative aspect-[2/3] rounded-2xl overflow-hidden border border-bar-brass/25 bg-bar-obsidian shadow-xl">
                <Image
                  src="/assets/bar/tandur-bar-crest-shelves.webp"
                  alt="Tandùr Craft Bar bartender beneath glowing bottle shelves and -BAR- neon with signature cocktails on the counter"
                  fill
                  quality={95}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 340px"
                  placeholder={imageBlurData["/assets/bar/tandur-bar-crest-shelves.webp"] ? "blur" : "empty"}
                  blurDataURL={imageBlurData["/assets/bar/tandur-bar-crest-shelves.webp"]}
                  className="object-contain"
                />
              </div>

              <div className="relative aspect-[2/3] rounded-2xl overflow-hidden border border-bar-brass/25 bg-bar-obsidian shadow-xl">
                <Image
                  src="/assets/bar/bar-menu-rocks-tent.webp"
                  alt="Tandùr Kitchen & Bar Happy Hour tabletop tent and Bar Menu paired with a crystal whiskey rocks cocktail"
                  fill
                  quality={95}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 340px"
                  placeholder={imageBlurData["/assets/bar/bar-menu-rocks-tent.webp"] ? "blur" : "empty"}
                  blurDataURL={imageBlurData["/assets/bar/bar-menu-rocks-tent.webp"]}
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Reservation CTA Panel */}
          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widestPlus text-bar-amber font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Scene 06 • Lounge Experience
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-bar-parchment font-normal leading-tight mb-4">
                MAKE ROOM FOR A{" "}
                <span className="text-bar-amber italic font-light">BETTER EVENING.</span>
              </h2>
              <p className="text-sm sm:text-base text-bar-muted font-light leading-relaxed">
                Reserve a seat along the illuminated bar counter or in our evening lounge in Oakville. Requests are confirmed by our hospitality team.
              </p>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm text-bar-muted pt-2 border-t border-bar-brass/20">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-bar-amber shrink-0" />
                <span>Bar &amp; Lounge Open Daily: 12:00 PM – 10:00 PM</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-bar-amber shrink-0" />
                <span>{restaurantInfo.address.formatted}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => openReservation("bar")}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-bar-amber hover:bg-bar-brass text-bar-obsidian text-xs uppercase tracking-luxury font-semibold transition-all shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                <span>RESERVE YOUR EXPERIENCE</span>
              </button>

              <Link
                href="/group-dining"
                className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full glass-bar hover:border-bar-amber text-xs uppercase tracking-luxury font-semibold text-bar-parchment transition-colors"
              >
                <span>Cocktail Lounge Groups</span>
                <ArrowRight className="w-3.5 h-3.5 text-bar-amber" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

