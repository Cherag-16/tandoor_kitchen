"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, Calendar } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { MenuBook } from "@/components/menu/MenuBook";
import { Footer } from "@/components/layout/Footer";
import { ReservationModal } from "@/components/reservations/ReservationModal";
import { MagneticButton } from "@/components/common/MagneticButton";

export default function MenuPage() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream-100 text-espresso-900 flex flex-col selection:bg-terracotta-500 selection:text-white">
      <Navbar onOpenReservation={() => setIsReservationOpen(true)} />

      <main className="flex-1 pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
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

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-widestPlus text-terracotta-600 font-semibold mb-2 block flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Full Culinary & Cocktail Collection
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-espresso-900 font-normal mb-4">
            Our Dining Menu
          </h1>
          <p className="text-espresso-600 text-sm sm:text-base font-light leading-relaxed mb-4">
            Authentic live-charcoal tandoor specialties, hand-stretched stuffed kulchas, slow-dum biryanis, and craft botanical cocktails in Oakville, Ontario.
          </p>

          <Link
            href="/bar"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-cream-50 hover:bg-terracotta-50 border border-terracotta-300 text-terracotta-800 text-xs uppercase tracking-luxury font-semibold transition-all shadow-sm"
          >
            <span>Looking for Cocktails? View Evening Bar & Lounge Menu</span>
            <span className="text-terracotta-500">→</span>
          </Link>
        </div>

        {/* Menu Book Component */}
        <div className="-mt-16">
          <MenuBook onOpenReservation={() => setIsReservationOpen(true)} />
        </div>

        {/* Bottom Reservation Banner */}
        <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-cream-50 border border-terracotta-400/30 text-center max-w-3xl mx-auto shadow-luxury">
          <h2 className="font-serif text-3xl sm:text-4xl text-espresso-900 font-normal mb-3">
            Ready to Experience the Flame?
          </h2>
          <p className="text-espresso-600 text-sm font-light mb-6 max-w-lg mx-auto">
            Reserve your table for an unforgettable evening of live clay-oven cooking and gracious Canadian hospitality.
          </p>
          <MagneticButton
            variant="terracotta"
            size="lg"
            onClick={() => setIsReservationOpen(true)}
          >
            <Calendar className="w-4 h-4 mr-2" />
            Reserve Your Table
          </MagneticButton>
        </div>
      </main>

      <Footer onOpenReservation={() => setIsReservationOpen(true)} />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </div>
  );
}
