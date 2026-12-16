import React from "react";
import Link from "next/link";
import { ArrowLeft, UtensilsCrossed } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, generateKitchenMenuSchema } from "@/lib/schema";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { KitchenMenuExperience } from "@/components/menu/KitchenMenuExperience";

export const metadata = buildPageMetadata({
  title: "Kitchen Menu | Charcoal Tandoor, Stuffed Kulchas & Curries",
  description:
    "Explore the complete Tandùr Kitchen dining menu in Oakville, Ontario: live charcoal appetizers, stuffed Amritsari kulchas, heritage curries, dum biryanis, breads & desserts.",
  path: "/menu",
  ogVariant: "kitchen",
});

export default function MenuPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Kitchen", path: "/kitchen" },
    { name: "Kitchen Menu", path: "/menu" },
  ]);
  const kitchenMenuSchema = generateKitchenMenuSchema();

  return (
    <div className="min-h-screen bg-cream-100 text-espresso-900 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(kitchenMenuSchema) }}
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

        <div className="max-w-3xl mb-8">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widestPlus text-terracotta-600 font-semibold mb-2">
            <UtensilsCrossed className="w-3.5 h-3.5" />
            Complete Dining Collection
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso-900 font-normal leading-tight mb-3">
            Tandùr Kitchen Menu
          </h1>
          <p className="text-sm sm:text-base text-espresso-600 font-light leading-relaxed">
            Every dish prepared to order over live hardwood charcoal and slow-simmered handi gravies in Oakville, Ontario.
          </p>
        </div>

        <KitchenMenuExperience />
      </main>

      <Footer theme="kitchen" />
    </div>
  );
}
