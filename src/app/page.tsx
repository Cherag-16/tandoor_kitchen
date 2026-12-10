import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/layout/Navbar";
import { CinematicIntro } from "@/components/hero/CinematicIntro";
import { HeroSection } from "@/components/hero/HeroSection";
import { SignatureDishes } from "@/components/signatures/SignatureDishes";
import { ExperienceGallery } from "@/components/gallery/ExperienceGallery";
import { HeritageStory } from "@/components/about/HeritageStory";
import { HospitalityPreviews } from "@/components/about/HospitalityPreviews";
import { TestimonialsSection } from "@/components/testimonials/TestimonialsSection";
import { LocationHours } from "@/components/location/LocationHours";
import { Footer } from "@/components/layout/Footer";

export const metadata = buildPageMetadata({
  title: "tandùr Kitchen & Bar | Clay-Oven Indian Dining & Craft Bar in Oakville, ON",
  description:
    "Authentic 900°F charcoal tandoor dining in Oakville, Ontario. Enjoy Amritsari stuffed kulchas, smoky tikkas, dum biryanis, craft cocktails, catering & private dining.",
  path: "/",
  ogVariant: "kitchen",
});

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream-100 text-espresso-900 flex flex-col relative">
      <CinematicIntro />
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <SignatureDishes />
        <ExperienceGallery />
        <HeritageStory />
        <HospitalityPreviews />
        <TestimonialsSection />
        <LocationHours />
      </main>

      <Footer theme="kitchen" />
    </div>
  );
}
