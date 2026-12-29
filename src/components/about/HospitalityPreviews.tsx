"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Flame, Users, ArrowRight, CheckCircle2 } from "lucide-react";
import { restaurantInfo } from "@/data/restaurantInfo";
import { imageBlurData } from "@/data/imageBlurData";

export const HospitalityPreviews: React.FC = () => {
  return (
    <section className="py-8 sm:py-11 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Section 8: Catering Preview */}
        <article className="rounded-3xl bg-cream-50 border border-cream-300 shadow-luxury overflow-hidden flex flex-col">
          <div className="relative h-56 sm:h-64 bg-cream-200">
            <Image
              src="/assets/gallery/01_copy.webp"
              alt="Tandùr catering spread with copper-pot biryani, skewers and kulchas"
              fill
              sizes="(max-width: 1024px) 100vw, 580px"
              placeholder={imageBlurData["/assets/gallery/01_copy.webp"] ? "blur" : "empty"}
              blurDataURL={imageBlurData["/assets/gallery/01_copy.webp"]}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/75 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-2 text-white">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-600/95 text-[10px] uppercase tracking-luxury font-semibold">
                <Flame className="w-3 h-3" /> Catering Services
              </span>
              <span className="text-xs font-light">Oakville &amp; GTA</span>
            </div>
          </div>

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl text-espresso-900 font-normal mb-2">
                Catering &amp; Live Tandoor Events
              </h2>
              <p className="text-sm text-espresso-600 font-light leading-relaxed mb-4">
                Bring authentic charcoal-grilled starters, heritage curries, stuffed kulchas, and dum biryanis to family celebrations, corporate lunches, and weddings.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-espresso-700">
                {restaurantInfo.cateringServices.map((svc) => (
                  <div key={svc.id} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-600 shrink-0" />
                    <span>{svc.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/catering"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs uppercase tracking-luxury font-semibold transition-colors self-start"
            >
              <span>Build Catering Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </article>

        {/* Section 9: Group Dining & Celebrations Preview */}
        <article className="rounded-3xl bg-cream-50 border border-cream-300 shadow-luxury overflow-hidden flex flex-col">
          <div className="relative h-56 sm:h-64 bg-cream-200">
            <Image
              src="/assets/gallery/PMJ072548.webp"
              alt="Mixed grill feast prepared for group dining celebrations at Tandùr Oakville"
              fill
              sizes="(max-width: 1024px) 100vw, 580px"
              placeholder={imageBlurData["/assets/gallery/PMJ072548.webp"] ? "blur" : "empty"}
              blurDataURL={imageBlurData["/assets/gallery/PMJ072548.webp"]}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/75 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-2 text-white">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-espresso-900/90 text-spice-300 text-[10px] uppercase tracking-luxury font-semibold border border-spice-400/40">
                <Users className="w-3 h-3" /> Group Dining &amp; Buyouts
              </span>
              <span className="text-xs font-light">From 20 – 80 Guests</span>
            </div>
          </div>

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl text-espresso-900 font-normal mb-2">
                Group Dining &amp; Celebrations
              </h2>
              <p className="text-sm text-espresso-600 font-light leading-relaxed mb-4">
                Celebrate milestone birthdays, family dinners, or cocktail socials with reserved group seating in our dining room and Bar &amp; Kitchen (open dining layout; no enclosed private rooms).
              </p>
              <div className="space-y-1.5 text-xs text-espresso-700">
                {restaurantInfo.privateSpaces.map((sp) => (
                  <div key={sp.id} className="flex items-center justify-between border-b border-cream-200 pb-1 last:border-b-0">
                    <span className="font-medium text-espresso-900">{sp.name}</span>
                    <span className="text-terracotta-700 font-semibold">{sp.capacityLabel}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/group-dining"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-espresso-900 hover:bg-terracotta-600 text-white text-xs uppercase tracking-luxury font-semibold transition-colors self-start"
            >
              <span>Plan Group Dining</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
};

