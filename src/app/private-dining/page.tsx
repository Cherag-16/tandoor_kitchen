"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Sparkles, Calendar, Users, Wine, CheckCircle2, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ReservationModal } from "@/components/reservations/ReservationModal";
import { PrivateEventModal } from "@/components/reservations/PrivateEventModal";
import { MagneticButton } from "@/components/common/MagneticButton";

export default function PrivateDiningPage() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isPrivateEventOpen, setIsPrivateEventOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream-100 text-espresso-900 flex flex-col selection:bg-terracotta-500 selection:text-white">
      <Navbar onOpenReservation={() => setIsReservationOpen(true)} />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Back navigation */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-espresso-600 hover:text-terracotta-600 transition-colors font-semibold"
          >
            <ArrowLeft className="w-4 h-4 text-terracotta-500" />
            Back to Homepage
          </Link>
        </div>

        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widestPlus text-terracotta-600 font-semibold mb-2 block flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Celebrations & Corporate Milestone Dining
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-espresso-900 font-normal mb-4">
            Private Dining & Catering
          </h1>
          <p className="text-espresso-600 text-sm sm:text-base font-light leading-relaxed">
            From intimate anniversary gatherings in our dining booths to corporate buyouts and full luxury tandoor catering across the Greater Toronto Area.
          </p>
        </div>

        {/* Hero Banner Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-20">
          <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-2xl relative aspect-[16/10] bg-cream-200">
            <Image
              src="/assets/gallery/01_copy.jpg"
              alt="Grand dining table feast at Tandùr"
              fill
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-espresso-900 font-normal leading-snug">
              Bespoke Menus Tailored to Your Occasion
            </h2>
            <p className="text-sm text-espresso-600 font-light leading-relaxed">
              Our culinary team collaborates directly with you to craft a personalized multi-course tasting journey. Enjoy sizzling skewers straight from the charcoal tandoor, warm hand-stretched kulchas, and curated cocktail pairings.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-espresso-800">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0" />
                <span>Custom tasting menus with vegetarian, halal, & gluten-free options</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-espresso-800">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0" />
                <span>Dedicated event coordinator & private service staff</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-espresso-800">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0" />
                <span>Curated botanical bar packages & wine pairings</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <MagneticButton
                variant="terracotta"
                size="md"
                onClick={() => setIsPrivateEventOpen(true)}
              >
                Inquire About Private Dining
              </MagneticButton>

              <Link
                href="/catering"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cream-100 hover:bg-cream-200 border border-cream-300 text-xs font-semibold tracking-luxury uppercase text-espresso-900 transition-all shadow-sm"
              >
                <span>Catering Packages</span>
                <ChevronRight className="w-4 h-4 text-terracotta-500" />
              </Link>
            </div>
          </div>
        </div>

        {/* Capacity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="p-8 rounded-3xl bg-cream-50 border border-cream-300 shadow-luxury">
            <div className="p-3 w-12 h-12 rounded-2xl bg-terracotta-100 text-terracotta-700 flex items-center justify-center mb-6">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-espresso-900 font-normal mb-2">
              Private Booths
            </h3>
            <p className="text-xs uppercase tracking-luxury text-terracotta-600 font-semibold mb-3">
              Up to 12 Guests
            </p>
            <p className="text-xs text-espresso-600 font-light leading-relaxed">
              Ideal for intimate birthday celebrations, family reunions, and executive business dinners seeking a relaxed atmosphere.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-cream-50 border border-cream-300 shadow-luxury">
            <div className="p-3 w-12 h-12 rounded-2xl bg-terracotta-100 text-terracotta-700 flex items-center justify-center mb-6">
              <Wine className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-espresso-900 font-normal mb-2">
              Cocktail Lounge
            </h3>
            <p className="text-xs uppercase tracking-luxury text-terracotta-600 font-semibold mb-3">
              20 – 35 Guests
            </p>
            <p className="text-xs text-espresso-600 font-light leading-relaxed">
              High-top tables and lounge seating paired with butlered tandoori canapés and artisanal botanical cocktail stations.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-cream-50 border border-cream-300 shadow-luxury">
            <div className="p-3 w-12 h-12 rounded-2xl bg-terracotta-100 text-terracotta-700 flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-espresso-900 font-normal mb-2">
              Full Buyout
            </h3>
            <p className="text-xs uppercase tracking-luxury text-terracotta-600 font-semibold mb-3">
              Up to 80+ Guests
            </p>
            <p className="text-xs text-espresso-600 font-light leading-relaxed">
              Complete private access to our entire Oakville restaurant and cocktail bar for weddings, sangeets, and major corporate galas.
            </p>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-cream-50 border border-terracotta-400/30 text-center max-w-3xl mx-auto shadow-luxury">
          <h2 className="font-serif text-3xl sm:text-4xl text-espresso-900 font-normal mb-3">
            Plan Your Next Gathering
          </h2>
          <p className="text-espresso-600 text-sm font-light mb-6 max-w-lg mx-auto">
            Contact our private events team to discuss custom menu selections, dates, and setup configurations.
          </p>
          <MagneticButton
            variant="terracotta"
            size="lg"
            onClick={() => setIsPrivateEventOpen(true)}
          >
            Start Event Inquiry
          </MagneticButton>
        </div>
      </main>

      <Footer onOpenReservation={() => setIsReservationOpen(true)} />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      <PrivateEventModal
        isOpen={isPrivateEventOpen}
        onClose={() => setIsPrivateEventOpen(false)}
      />
    </div>
  );
}
