"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { SignatureDishes } from "@/components/signatures/SignatureDishes";
import { MenuBook } from "@/components/menu/MenuBook";
import { TandurCraftBar } from "@/components/bar/TandurCraftBar";
import { HeritageStory } from "@/components/about/HeritageStory";
import { ExperienceGallery } from "@/components/gallery/ExperienceGallery";
import { TestimonialsSection } from "@/components/testimonials/TestimonialsSection";
import { LocationHours } from "@/components/location/LocationHours";
import { Footer } from "@/components/layout/Footer";
import { ReservationModal } from "@/components/reservations/ReservationModal";
import { PrivateEventModal } from "@/components/reservations/PrivateEventModal";

export default function Home() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isPrivateEventOpen, setIsPrivateEventOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream-100 text-espresso-900 flex flex-col relative selection:bg-terracotta-500 selection:text-white">
      {/* Navigation */}
      <Navbar onOpenReservation={() => setIsReservationOpen(true)} />

      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection onOpenReservation={() => setIsReservationOpen(true)} />

        {/* 3D Chef Signatures */}
        <SignatureDishes />

        {/* Our Dining Menu with 3D Page Turn Transitions */}
        <MenuBook onOpenReservation={() => setIsReservationOpen(true)} />

        {/* The Tandùr Craft Bar & Botanical Mixology */}
        <TandurCraftBar onOpenReservation={() => setIsReservationOpen(true)} />

        {/* Authentic Heritage Story */}
        <HeritageStory />

        {/* Atmosphere, Social Photos & Instagram Reels Gallery */}
        <ExperienceGallery />

        {/* Canadian Diner Testimonials */}
        <TestimonialsSection />

        {/* Oakville Location & Hours with Map */}
        <LocationHours onOpenReservation={() => setIsReservationOpen(true)} />
      </main>

      {/* Footer */}
      <Footer onOpenReservation={() => setIsReservationOpen(true)} />

      {/* Reservation Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

      {/* Private Events Modal */}
      <PrivateEventModal
        isOpen={isPrivateEventOpen}
        onClose={() => setIsPrivateEventOpen(false)}
      />
    </div>
  );
}
