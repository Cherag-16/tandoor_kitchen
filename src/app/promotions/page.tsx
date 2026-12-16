import React from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/lib/schema";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PromotionsShowcase } from "@/components/promotions/PromotionsShowcase";
import { getPublicPromotions } from "@/lib/promotions";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Promotions, Happy Hour & Seasonal Offers | Oakville, ON",
  description:
    "Explore current promotions, Weekday Happy Hour at Tandùr Bar & Lounge, seasonal biryani features, and culinary specials at tandùr Kitchen & Bar in Oakville.",
  path: "/promotions",
  ogVariant: "kitchen",
  keywords: [
    "Oakville happy hour",
    "Indian restaurant promotions Oakville",
    "Tandur specials",
  ],
});

export default async function PromotionsPage() {
  const { promotions } = await getPublicPromotions();
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Promotions", path: "/promotions" },
  ]);
  const webPageSchema = generateWebPageSchema({
    name: "Promotions, Happy Hour & Seasonal Offers | Oakville, ON",
    description:
      "Current Happy Hour specials at Tandùr Bar & Lounge and featured culinary promotions at tandùr Kitchen & Bar in Oakville.",
    path: "/promotions",
    aboutId: "lounge",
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
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Featured Offers &amp; Lounge Hours
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso-900 font-normal leading-tight mb-3">
            Promotions &amp; Seasonal Features
          </h1>
          <p className="text-sm sm:text-base text-espresso-600 font-light leading-relaxed">
            Discover current culinary highlights from our charcoal clay oven and curated Happy Hour features inside Tandùr Bar &amp; Lounge.
          </p>
        </div>

        <PromotionsShowcase initialPromotions={promotions} />
      </main>

      <Footer theme="kitchen" />
    </div>
  );
}
