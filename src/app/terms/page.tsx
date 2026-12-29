import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { restaurantInfo } from "@/data/restaurantInfo";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Reservation request policy, catering and group dining terms, allergy notice, and responsible beverage service for tandùr Kitchen & Bar in Oakville.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-cream-100 text-espresso-900 flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 sm:pt-28 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full">
        <div className="mb-6">
          <Link
            href="/kitchen"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-espresso-600 hover:text-terracotta-600 font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-terracotta-600" />
            Back to Kitchen
          </Link>
        </div>

        <h1 className="font-serif text-4xl text-espresso-900 font-normal mb-4">Terms &amp; Conditions</h1>
        <p className="text-xs text-espresso-500 mb-8">Last Updated: December 2026</p>

        <div className="space-y-6 text-sm text-espresso-700 font-light leading-relaxed bg-cream-50 p-6 sm:p-8 rounded-3xl border border-cream-300">
          <section>
            <h2 className="font-serif text-xl text-espresso-900 mb-2">1. Reservation &amp; Event Requests</h2>
            <p>
              Online table reservations, Bar &amp; Kitchen seat requests, catering enquiries, and group dining requests submitted through this website are logged as <strong>Pending Staff Confirmation</strong>. A booking is finalized only once confirmed by our host or events coordinator.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-espresso-900 mb-2">2. Menu Pricing &amp; Availability</h2>
            <p>
              Menu prices are listed in Canadian Dollars (CAD) before applicable taxes and gratuities and may change seasonally. Seasonal dishes or bar pours are subject to daily availability.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-espresso-900 mb-2">3. Allergies &amp; Dietary Information</h2>
            <p>{restaurantInfo.allergenNotice}</p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-espresso-900 mb-2">4. Responsible Beverage Service</h2>
            <p>
              Alcoholic beverages served at {restaurantInfo.barName} are available exclusively to guests of legal drinking age in Ontario (19+ with valid government photo ID). {restaurantInfo.responsibleDrinkingNotice}
            </p>
          </section>
        </div>
      </main>

      <Footer theme="kitchen" />
    </div>
  );
}

