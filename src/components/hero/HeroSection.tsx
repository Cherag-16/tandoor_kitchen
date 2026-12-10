"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { BookOpen, Calendar, MapPin, Sparkles, Star } from "lucide-react";
import { MagneticButton } from "@/components/common/MagneticButton";
import { restaurantInfo } from "@/data/restaurantInfo";
import { imageBlurData } from "@/data/imageBlurData";
import { useBooking } from "@/components/providers/BookingProvider";

const AmbientCanvas3D = dynamic(
  () => import("./AmbientCanvas3D").then((m) => m.AmbientCanvas3D),
  { ssr: false }
);

interface HeroSectionProps {
  onOpenReservation?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenReservation }) => {
  const { openReservation } = useBooking();

  const handleReserve = () => {
    if (onOpenReservation) onOpenReservation();
    else openReservation("kitchen");
  };

  return (
    <section className="relative min-h-[82vh] flex items-center justify-center pt-24 pb-12 lg:pt-28 lg:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-cream-100 rattan-pattern">
      <AmbientCanvas3D />

      <div className="absolute top-20 left-4 sm:left-10 w-24 sm:w-32 h-24 sm:h-32 pointer-events-none opacity-20 z-0">
        <Image
          src="/assets/branding/leaf1.png"
          alt=""
          fill
          sizes="128px"
          className="object-contain"
        />
      </div>
      <div className="absolute bottom-10 right-4 sm:right-10 w-28 sm:w-36 h-28 sm:h-36 pointer-events-none opacity-20 z-0 rotate-45">
        <Image
          src="/assets/branding/leaf2.png"
          alt=""
          fill
          sizes="144px"
          className="object-contain"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cream-50 border border-terracotta-400/30 text-terracotta-700 text-[11px] font-semibold uppercase tracking-widestPlus mb-5 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-terracotta-500" />
            <span>Oakville, Ontario • Live Clay-Oven &amp; Craft Bar</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl xl:text-7xl text-espresso-900 font-normal leading-[1.08] mb-5">
            Flavours Rooted in{" "}
            <span className="italic text-terracotta-600 font-serif">Heritage.</span>
          </h1>

          <p className="text-espresso-600 text-base sm:text-lg font-light leading-relaxed max-w-xl mx-auto lg:mx-0 mb-7">
            Hand-stretched Amritsari kulchas blistered in our 900°F live charcoal tandoor, slow-simmered heritage curries, and botanical mixology in Oakville.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-8">
            <Link href="/menu">
              <MagneticButton variant="terracotta" size="lg">
                <BookOpen className="w-4 h-4 mr-1.5" />
                Explore Menu
              </MagneticButton>
            </Link>

            <MagneticButton variant="outline" size="lg" onClick={handleReserve}>
              <Calendar className="w-4 h-4 mr-1.5" />
              Reserve a Table
            </MagneticButton>
          </div>

          <div className="pt-5 border-t border-cream-300/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-espresso-600 font-light">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-terracotta-500" />
              <span>
                {restaurantInfo.address.street} {restaurantInfo.address.suite},{" "}
                {restaurantInfo.address.city}, {restaurantInfo.address.province}
              </span>
            </div>

            <div className="flex items-center gap-1.5 font-medium text-espresso-700">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span>
                {restaurantInfo.rating.score}/5 ({restaurantInfo.rating.reviewCount}{" "}
                {restaurantInfo.rating.source})
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          <div className="relative w-full max-w-md aspect-[3/4] rounded-t-full rounded-b-3xl overflow-hidden border-4 border-terracotta-500/25 shadow-2xl bg-cream-200">
            <Image
              src="/assets/dishes/appetizers/PMJ06192.webp"
              alt="Tandoor-charred Paneer Tikka skewers at tandùr Kitchen & Bar"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 448px"
              placeholder={imageBlurData["/assets/dishes/appetizers/PMJ06192.webp"] ? "blur" : "empty"}
              blurDataURL={imageBlurData["/assets/dishes/appetizers/PMJ06192.webp"]}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/75 via-transparent to-black/10" />

            <div className="absolute bottom-6 left-6 right-6 text-center text-white">
              <span className="text-[10px] uppercase tracking-luxury text-spice-300 font-semibold block mb-1">
                Charcoal Signature
              </span>
              <h2 className="font-serif text-2xl text-white font-normal mb-1">
                Tandoor Paneer Tikka
              </h2>
              <p className="text-xs text-cream-200 font-light italic">
                Spiced curd marinade • Blistered over live 900°F embers
              </p>
            </div>
          </div>

          <div className="hidden sm:flex absolute -bottom-4 -left-6 bg-cream-50/95 backdrop-blur-md p-3.5 rounded-2xl border border-cream-300 shadow-luxury items-center gap-3 max-w-xs">
            <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-cream-200 shrink-0 border border-cream-300">
              <Image
                src="/assets/dishes/kulchas/PMJ05717.webp"
                alt="Amritsari Stuffed Kulcha served with Pindi chole"
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-luxury text-terracotta-600 font-bold block">
                Tandoor Specialty
              </span>
              <p className="font-serif text-sm font-medium text-espresso-900 leading-snug">
                Amritsari Stuffed Kulcha
              </p>
              <p className="text-[11px] text-espresso-500 font-light">
                Served with Chole, Chutney &amp; Onions
              </p>
            </div>
          </div>

          <div className="absolute -top-4 -right-2 sm:-right-4 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-cream-50/95 backdrop-blur-md p-2 border border-terracotta-400/35 shadow-luxury flex items-center justify-center">
            <div className="w-12 h-12 sm:w-14 sm:h-14 relative">
              <Image
                src="/assets/branding/tandur_logo_badge.png"
                alt="tandùr emblem"
                fill
                sizes="56px"
                className="object-contain"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
