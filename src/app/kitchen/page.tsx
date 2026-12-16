import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/lib/schema";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { SignatureDishes } from "@/components/signatures/SignatureDishes";
import { ExperienceGallery } from "@/components/gallery/ExperienceGallery";
import { HeritageStory } from "@/components/about/HeritageStory";
import { HospitalityPreviews } from "@/components/about/HospitalityPreviews";
import { TestimonialsSection } from "@/components/testimonials/TestimonialsSection";
import { LocationHours } from "@/components/location/LocationHours";
import { Footer } from "@/components/layout/Footer";

export const metadata = buildPageMetadata({
  title: "tandùr Kitchen | Clay-Oven Indian Dining & Group Celebrations in Oakville, ON",
  description:
    "Authentic charcoal tandoor dining in Oakville, Ontario. Enjoy Amritsari stuffed kulchas, smoky tikkas, dum biryanis, botanical cocktails, catering & group dining.",
  path: "/kitchen",
  ogVariant: "kitchen",
  keywords: [
    "Tandur Kitchen Oakville",
    "Authentic Indian dining Oakville",
    "Charcoal tandoor Oakville",
  ],
});

export default function KitchenPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Kitchen", path: "/kitchen" },
  ]);
  const webPageSchema = generateWebPageSchema({
    name: "tandùr Kitchen | Clay-Oven Indian Dining in Oakville, ON",
    description:
      "Live charcoal clay-oven tandoor dining, Amritsari stuffed kulchas, dum biryanis, Indian catering, and group dining in Oakville, Ontario.",
    path: "/kitchen",
    aboutId: "restaurant",
  });

  return (
    <div className="min-h-screen bg-cream-100 text-espresso-900 flex flex-col relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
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
