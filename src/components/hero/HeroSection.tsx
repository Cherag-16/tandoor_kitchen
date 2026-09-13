"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Calendar, MapPin, Sparkles, Star } from "lucide-react";
import { MagneticButton } from "@/components/common/MagneticButton";
import { AmbientCanvas3D } from "./AmbientCanvas3D";
import { restaurantInfo } from "@/data/restaurantInfo";

interface HeroSectionProps {
  onOpenReservation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenReservation }) => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-cream-100 rattan-pattern">
      {/* 3D Ambient Ember Canvas in background */}
      <AmbientCanvas3D />

      {/* Decorative Brand Leaves */}
      <div className="absolute top-20 left-4 sm:left-12 w-28 sm:w-36 h-28 sm:h-36 pointer-events-none opacity-25 z-0">
        <Image src="/assets/branding/leaf1.png" alt="Botanical leaf motif" fill className="object-contain" />
      </div>
      <div className="absolute bottom-16 right-4 sm:right-12 w-32 sm:w-44 h-32 sm:h-44 pointer-events-none opacity-25 z-0 rotate-45">
        <Image src="/assets/branding/leaf2.png" alt="Botanical leaf motif" fill className="object-contain" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          {/* Tagline / Subtitle Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cream-50 border border-terracotta-400/30 text-terracotta-700 text-xs font-semibold uppercase tracking-widestPlus mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-terracotta-500" />
            <span>Oakville, Ontario • Contemporary Clay-Oven & Bar</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif text-4xl sm:text-6xl xl:text-7xl text-espresso-900 font-normal leading-[1.1] mb-6">
            Flavours Rooted in <span className="italic text-terracotta-600 font-serif">Heritage.</span>
          </h1>

          {/* Authentic Description */}
          <p className="text-espresso-600 text-base sm:text-lg font-light leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
            Experience the ancient art of the 900°F live charcoal tandoor oven. Hand-stretched artisanal stuffed kulchas, succulent charred tikkas, and botanical craft mixology in an elevated light-luxury ambiance.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
            <Link href="#menu-book">
              <MagneticButton variant="terracotta" size="lg">
                <BookOpen className="w-4 h-4 mr-1.5" />
                Explore Menu Book
              </MagneticButton>
            </Link>

            <MagneticButton variant="outline" size="lg" onClick={onOpenReservation}>
              <Calendar className="w-4 h-4 mr-1.5" />
              Reserve a Table
            </MagneticButton>
          </div>

          {/* Location & Social Proof Strip */}
          <div className="pt-6 border-t border-cream-300/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-espresso-600 font-light">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-terracotta-500" />
              <span>2501 Third Line Unit # D4, Oakville, ON</span>
            </div>

            <div className="flex items-center gap-1.5 text-amber-600 font-medium">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-espresso-700">4.9 Star Dining Experience</span>
            </div>
          </div>
        </motion.div>

        {/* Right Hero Visual: Arched Frame & 3D Layered Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          {/* Main Arched Showcase Image */}
          <div className="relative w-full max-w-md aspect-[3/4] rounded-t-full rounded-b-3xl overflow-hidden border-4 border-terracotta-500/30 shadow-2xl bg-cream-200">
            <Image
              src="/assets/dishes/appetizers/PMJ06192.jpg"
              alt="Murgh Malai Reshmi Tikka on Live Charcoal at Tandùr"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 500px"
              className="object-cover"
            />
            {/* Subtle gradient vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/70 via-transparent to-black/10" />

            {/* Bottom Arched Banner */}
            <div className="absolute bottom-6 left-6 right-6 text-center text-white">
              <span className="text-[10px] uppercase tracking-luxury text-spice-300 font-semibold block mb-1">
                Signature Skewer
              </span>
              <h3 className="font-serif text-2xl text-white font-normal mb-1">
                Murgh Malai Reshmi Tikka
              </h3>
              <p className="text-xs text-cream-200 font-light italic">
                Overnight cream marinade • White peppercorn • Live charcoal
              </p>
            </div>
          </div>

          {/* Floating Stuffed Kulcha Badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-4 sm:-left-8 bg-cream-50/95 backdrop-blur-md p-4 rounded-2xl border border-cream-300 shadow-luxury flex items-center gap-3.5 max-w-xs"
          >
            <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-cream-200 shrink-0 border border-cream-300">
              <Image
                src="/assets/dishes/appetizers/PMJ06193.jpg"
                alt="Amritsari Stuffed Kulcha"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-luxury text-terracotta-600 font-bold block">
                Tandoor Masterpiece
              </span>
              <h4 className="font-serif text-sm font-medium text-espresso-900 leading-snug">
                Amritsari Stuffed Kulcha
              </h4>
              <p className="text-[11px] text-espresso-500 font-light">
                Flaky, blistered, served with Pindi chana
              </p>
            </div>
          </motion.div>

          {/* Floating Brand Arch Seal */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -top-6 -right-2 sm:-right-6 w-20 h-20 rounded-full bg-cream-50/95 backdrop-blur-md p-2 border border-terracotta-400/40 shadow-luxury flex items-center justify-center text-center"
          >
            <div className="w-14 h-14 relative">
              <Image
                src="/assets/branding/tandur_logo_badge.png"
                alt="tandùr brand emblem"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
