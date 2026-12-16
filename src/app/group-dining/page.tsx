import React from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/lib/schema";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PrivateDiningPlanner } from "@/components/dining/PrivateDiningPlanner";

export const metadata = buildPageMetadata({
  title: "Group Dining, Celebrations & Venue Buyouts | Oakville, ON",
  description:
    "Plan large group bookings (from 20 guests) and full venue buyouts (50–80 guests) for celebrations and corporate gatherings at tandùr Kitchen & Bar in Oakville.",
  path: "/group-dining",
  ogVariant: "kitchen",
  keywords: [
    "Group dining Oakville",
    "Indian group restaurant Oakville",
    "Corporate group lunch Oakville",
  ],
});

export default function GroupDiningPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Group Dining", path: "/group-dining" },
  ]);
  const webPageSchema = generateWebPageSchema({
    name: "Group Dining, Celebrations & Venue Buyouts | Oakville, ON",
    description:
      "Large group bookings starting from 20 guests and full venue buyouts for 50 to 80 guests at tandùr Kitchen & Bar in Oakville.",
    path: "/group-dining",
    aboutId: "restaurant",
  });

  return (
    <div className="min-h-screen bg-cream-100 text-espresso-900 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Navbar />

      <main className="flex-1 pt-24 sm:pt-28 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="mb-5">
          <Link
            href="/kitchen"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-espresso-600 hover:text-terracotta-600 transition-colors font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-terracotta-600" />
            Back to Kitchen
          </Link>
        </div>

        <div className="max-w-3xl mb-7">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widestPlus text-terracotta-600 font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Celebrations &amp; Corporate Gatherings
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso-900 font-normal leading-tight mb-3">
            Group Dining &amp; Celebrations
          </h1>
          <p className="text-sm sm:text-base text-espresso-600 font-light leading-relaxed">
            Large group bookings starting from 20 guests and full venue buyouts (50–80 guests) tailored to your occasion in Oakville, Ontario. (Open dining room layout without enclosed private rooms.)
          </p>
        </div>

        <PrivateDiningPlanner />
      </main>

      <Footer theme="kitchen" />
    </div>
  );
}
