import React from "react";
import Link from "next/link";
import { ArrowLeft, Flame } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/lib/schema";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CateringPlanner } from "@/components/catering/CateringPlanner";

export const metadata = buildPageMetadata({
  title: "Indian Catering & Live Tandoor Events | Oakville & GTA",
  description:
    "Order bespoke Indian catering from tandùr Kitchen & Bar in Oakville, Burlington & Halton Region. Build your feast from our full kitchen menu with drop-off, chafing setup, full service or live tandoor.",
  path: "/catering",
  ogVariant: "kitchen",
  keywords: [
    "Indian catering Oakville",
    "Live tandoor catering Halton",
    "Corporate Indian catering Burlington",
  ],
});

export default function CateringPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Catering", path: "/catering" },
  ]);
  const webPageSchema = generateWebPageSchema({
    name: "Indian Catering & Live Tandoor Service | Oakville & Halton Region",
    description:
      "Drop-off catering, chafing dish setup, full-service hospitality, and live tandoor service for events across Oakville, Burlington, Mississauga, Milton, and the GTA.",
    path: "/catering",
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
            <Flame className="w-3.5 h-3.5" />
            Events &amp; Celebrations
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso-900 font-normal leading-tight mb-3">
            Catering &amp; Live Tandoor Service
          </h1>
          <p className="text-sm sm:text-base text-espresso-600 font-light leading-relaxed">
            Custom clay-oven spreads across Oakville, Burlington, Mississauga, and the Greater Toronto Area.
          </p>
        </div>

        <CateringPlanner />
      </main>

      <Footer theme="kitchen" />
    </div>
  );
}
