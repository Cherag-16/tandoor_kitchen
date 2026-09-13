"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CraftBarSection } from "@/components/bar/CraftBarSection";
import { ReservationModal } from "@/components/reservations/ReservationModal";

export default function BarPage() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream-100 text-espresso-900 flex flex-col selection:bg-terracotta-500 selection:text-white">
      <Navbar onOpenReservation={() => setIsReservationOpen(true)} />

      <main className="flex-1 pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-espresso-600 hover:text-terracotta-600 transition-colors font-semibold"
          >
            <ArrowLeft className="w-4 h-4 text-terracotta-500" />
            Back to Homepage
          </Link>
        </div>

        <CraftBarSection
          onOpenReservation={() => setIsReservationOpen(true)}
          isStandalonePage={true}
        />
      </main>

      <Footer onOpenReservation={() => setIsReservationOpen(true)} />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </div>
  );
}
