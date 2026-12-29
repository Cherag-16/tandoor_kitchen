import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, Compass, MapPin, Wine } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { restaurantInfo } from "@/data/restaurantInfo";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream-100 text-espresso-900 flex flex-col rattan-pattern">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="max-w-2xl w-full rounded-t-[10rem] rounded-b-3xl bg-cream-50 border border-terracotta-400/30 shadow-luxury px-6 py-12 sm:p-14 text-center relative overflow-hidden">
          {/* Fine brass inner arch accent */}
          <div
            className="absolute inset-3 sm:inset-4 rounded-t-[9rem] rounded-b-2xl border border-spice-400/25 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center">
            <div className="relative w-14 h-16 mb-4">
              <Image
                src="/assets/branding/tandur_logo_badge.png"
                alt="tandùr emblem"
                fill
                sizes="56px"
                className="object-contain"
              />
            </div>

            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-terracotta-50 border border-terracotta-300/60 text-terracotta-700 text-[11px] uppercase tracking-widestPlus font-semibold mb-4">
              <Compass className="w-3.5 h-3.5" />
              404 • Off the Menu
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl text-espresso-900 font-normal leading-tight mb-4">
              This Page Could Not{" "}
              <span className="italic text-terracotta-600">Be Found.</span>
            </h1>

            <p className="text-sm sm:text-base text-espresso-600 font-light leading-relaxed max-w-md mb-8">
              The table or URL you followed may have moved or contains a small typo. Step straight into Bar &amp; Kitchen or return to our Oakville Kitchen dining room.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-8 w-full">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-bar-obsidian hover:bg-bar-espresso text-bar-amber border border-bar-brass/35 text-xs uppercase tracking-luxury font-semibold transition-colors"
              >
                <Wine className="w-4 h-4" />
                <span>Enter Bar &amp; Kitchen</span>
              </Link>

              <Link
                href="/kitchen"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs uppercase tracking-luxury font-semibold transition-colors shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Explore Kitchen</span>
              </Link>
            </div>

            <div className="pt-6 border-t border-cream-300 w-full flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-espresso-600">
              <Link
                href="/menu"
                className="inline-flex items-center gap-1.5 hover:text-terracotta-700 font-medium"
              >
                <BookOpen className="w-3.5 h-3.5 text-terracotta-600" />
                <span>Explore Dining Menu</span>
              </Link>
              <Link
                href="/bar/menu"
                className="inline-flex items-center gap-1.5 hover:text-terracotta-700 font-medium"
              >
                <Wine className="w-3.5 h-3.5 text-terracotta-600" />
                <span>Cocktails &amp; Spirits</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 hover:text-terracotta-700 font-medium"
              >
                <MapPin className="w-3.5 h-3.5 text-terracotta-600" />
                <span>{restaurantInfo.address.city} Location</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer theme="kitchen" />
    </div>
  );
}

