import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Phone, ShoppingBag, Sparkles, UtensilsCrossed, Wine } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/lib/schema";
import { restaurantInfo } from "@/data/restaurantInfo";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { OrderOnlineActions } from "@/components/order/OrderOnlineActions";

export const metadata = buildPageMetadata({
  title: "Online Ordering Coming Soon | Takeout & Pickup in Oakville",
  description:
    "Direct online ordering for takeout and pickup at tandùr Kitchen & Bar in Oakville, Ontario is coming soon. Call 905-582-1253 to place a fresh pickup order daily from 12:00 PM to 10:00 PM.",
  path: "/order-online",
  ogVariant: "kitchen",
  keywords: [
    "Order Indian food Oakville",
    "Tandur Kitchen takeout Oakville",
    "Indian food pickup Third Line Oakville",
  ],
});

export default function OrderOnlinePage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Online Ordering", path: "/order-online" },
  ]);
  const webPageSchema = generateWebPageSchema({
    name: "Online Ordering Coming Soon | tandùr Kitchen & Bar",
    description:
      "Direct online ordering for takeout and pickup at tandùr Kitchen & Bar in Oakville is launching soon. Call 905-582-1253 for pickup.",
    path: "/order-online",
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

      <main className="flex-1 pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex flex-col justify-center">
        {/* Return navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-espresso-600 hover:text-terracotta-600 transition-colors font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-terracotta-600" />
            <span>Back to Bar &amp; Lounge</span>
          </Link>

          <Link
            href="/kitchen"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-espresso-600 hover:text-terracotta-600 transition-colors font-semibold"
          >
            <UtensilsCrossed className="w-3.5 h-3.5 text-terracotta-600" />
            <span>Explore Kitchen</span>
          </Link>
        </div>

        {/* Main Coming Soon Feature Card */}
        <section
          aria-labelledby="order-online-heading"
          className="rounded-3xl bg-cream-50 border border-cream-300 shadow-2xl p-6 sm:p-10 lg:p-12 text-center relative overflow-hidden"
        >
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full opacity-35 blur-3xl bg-terracotta-200"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <div className="w-20 h-24 mx-auto relative">
              <Image
                src="/assets/branding/tandur_logo_badge.png"
                alt="tandùr emblem"
                fill
                sizes="96px"
                priority
                className="object-contain"
              />
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-terracotta-50 border border-terracotta-300/60 text-terracotta-700 text-[11px] uppercase tracking-widestPlus font-semibold">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Coming Soon • Online Ordering</span>
            </div>

            <h1
              id="order-online-heading"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso-900 font-normal leading-tight"
            >
              Direct Online Ordering{" "}
              <span className="text-terracotta-600 italic font-light">Launching Soon.</span>
            </h1>

            <p className="text-sm sm:text-base text-espresso-700 font-light leading-relaxed">
              We are finalizing our online ordering experience so every hand-stretched Amritsari
              kulcha, smoky tandoor skewer, and slow-simmered curry is timed fresh straight from our
              Oakville kitchen to your pickup window.
            </p>

            {/* Immediate Call for Pickup Option */}
            <div className="pt-2">
              <a
                href={`tel:${restaurantInfo.phone}`}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-espresso-900 hover:bg-terracotta-700 text-cream-50 text-xs uppercase tracking-luxury font-semibold transition-all shadow-lg"
              >
                <Phone className="w-4 h-4 text-spice-400" />
                <span>Call for Takeout Pickup: {restaurantInfo.phoneFormatted}</span>
              </a>
            </div>

            {/* Verified Hours */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-espresso-600 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-terracotta-600" />
                <span>Open Daily 12:00 PM – 10:00 PM</span>
              </span>
              <span className="text-spice-500">•</span>
              <span>
                {restaurantInfo.address.street} {restaurantInfo.address.suite},{" "}
                {restaurantInfo.address.city}, {restaurantInfo.address.province}
              </span>
            </div>

            {/* Secondary Interactive Actions */}
            <div className="pt-5 border-t border-cream-300/80 space-y-4">
              <OrderOnlineActions />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left">
                <Link
                  href="/bar/menu"
                  className="p-4 rounded-2xl bg-bar-obsidian text-bar-parchment border border-bar-brass/30 hover:border-bar-amber transition-all group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] uppercase tracking-widest text-bar-amber font-semibold">
                      tandùr Bar &amp; Lounge
                    </span>
                    <Wine className="w-4 h-4 text-bar-brass group-hover:text-bar-amber transition-colors" />
                  </div>
                  <p className="font-serif text-lg">Explore Cocktails &amp; Bar Fare →</p>
                </Link>

                <Link
                  href="/catering"
                  className="p-4 rounded-2xl bg-cream-100 text-espresso-900 border border-cream-300 hover:border-terracotta-400 transition-all group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] uppercase tracking-widest text-terracotta-600 font-semibold">
                      Events &amp; Gatherings
                    </span>
                    <Sparkles className="w-4 h-4 text-terracotta-600" />
                  </div>
                  <p className="font-serif text-lg">Plan Event Catering →</p>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer theme="kitchen" />
    </div>
  );
}
