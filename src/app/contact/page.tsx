import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Phone, MapPin, MessageSquarePlus } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { generateBreadcrumbSchema } from "@/lib/schema";
import { restaurantInfo } from "@/data/restaurantInfo";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LocationHours } from "@/components/location/LocationHours";

export const metadata = buildPageMetadata({
  title: "Contact, Hours & Directions | Oakville, Ontario",
  description:
    "Visit tandùr Kitchen & Bar at 2501 Third Line Unit # D4, Oakville, ON L6M 5A9. Open daily 12:00 PM – 10:00 PM. Call 905-582-1253 or email tanduroakville@gmail.com for dining, bar, catering or private events.",
  path: "/contact",
  ogVariant: "kitchen",
});

export default function ContactPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <div className="min-h-screen bg-cream-100 text-espresso-900 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Navbar />

      <main className="flex-1 pt-24 sm:pt-28 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-espresso-600 hover:text-terracotta-600 font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-terracotta-600" />
              Back to Kitchen
            </Link>
          </div>

          <div className="max-w-3xl mb-8">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widestPlus text-terracotta-600 font-semibold mb-2">
              <MapPin className="w-3.5 h-3.5" />
              Oakville Hospitality Desk
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-espresso-900 font-normal leading-tight mb-3">
              Contact &amp; Directions
            </h1>
            <p className="text-sm sm:text-base text-espresso-600 font-light leading-relaxed">
              Reach our Oakville dining room, Craft Bar, or catering team directly by phone or email for reservations, catering quotes, and group dining.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            <a
              href={`tel:${restaurantInfo.phone}`}
              className="p-6 rounded-3xl bg-cream-50 border border-cream-300 hover:border-terracotta-400 shadow-sm transition-colors"
            >
              <Phone className="w-5 h-5 text-terracotta-600 mb-3" />
              <h2 className="font-serif text-xl text-espresso-900 mb-1">Telephone</h2>
              <p className="text-sm font-semibold text-terracotta-700">{restaurantInfo.phoneFormatted}</p>
              <p className="text-xs text-espresso-500 mt-1">Daily 12:00 PM – 10:00 PM</p>
            </a>

            <a
              href={`mailto:${restaurantInfo.email}`}
              className="p-6 rounded-3xl bg-cream-50 border border-cream-300 hover:border-terracotta-400 shadow-sm transition-colors"
            >
              <Mail className="w-5 h-5 text-terracotta-600 mb-3" />
              <h2 className="font-serif text-xl text-espresso-900 mb-1">Restaurant Email</h2>
              <p className="text-sm font-semibold text-terracotta-700 break-all">{restaurantInfo.email}</p>
              <p className="text-xs text-espresso-500 mt-1">
                Dining, Craft Bar, Catering &amp; Private Events
              </p>
            </a>

            <a
              href={restaurantInfo.socials.googleReview}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-3xl bg-cream-50 border border-cream-300 hover:border-terracotta-400 shadow-sm transition-colors"
            >
              <MessageSquarePlus className="w-5 h-5 text-terracotta-600 mb-3" />
              <h2 className="font-serif text-xl text-espresso-900 mb-1">Guest Reviews</h2>
              <p className="text-sm font-semibold text-terracotta-700">Leave a Google Review →</p>
              <p className="text-xs text-espresso-500 mt-1">
                {restaurantInfo.rating.score}/5 Rating across {restaurantInfo.rating.reviewCount}+ Votes
              </p>
            </a>
          </div>
        </div>

        <LocationHours />
      </main>

      <Footer theme="kitchen" />
    </div>
  );
}
