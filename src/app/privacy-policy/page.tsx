import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { restaurantInfo } from "@/data/restaurantInfo";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How tandùr Kitchen & Bar in Oakville collects, uses, retains, and deletes reservation, catering, and group dining inquiry information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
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

        <h1 className="font-serif text-4xl text-espresso-900 font-normal mb-4">Privacy Policy</h1>
        <p className="text-xs text-espresso-500 mb-8">Last Updated: December 2026</p>

        <div className="space-y-6 text-sm text-espresso-700 font-light leading-relaxed bg-cream-50 p-6 sm:p-8 rounded-3xl border border-cream-300">
          <section>
            <h2 className="font-serif text-xl text-espresso-900 mb-2">1. Information We Collect</h2>
            <p>
              When you submit a table reservation request, Bar &amp; Kitchen seat request, catering enquiry, or group dining request at {restaurantInfo.legalName}, we collect only the contact and booking details you provide: your name, email address, phone number, preferred date/time, party size, seating or space preference, venue address (for catering), and any dietary or special requests.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-espresso-900 mb-2">2. How Information Is Used</h2>
            <p>
              Your details are stored securely in our hospitality database and used strictly to review availability, send booking status notifications, prepare custom catering or group dining proposals, and accommodate allergies or dietary notes during your visit. We do not sell or rent guest data to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-espresso-900 mb-2">3. Analytics &amp; Security</h2>
            <p>
              When analytics are enabled, only anonymized usage events (such as menu category clicks or form submission counts) are recorded without personal names, email addresses, or phone numbers. Technical logs and rate-limit hashes help protect our forms against automated spam.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-espresso-900 mb-2">4. Data Retention &amp; Deletion Requests</h2>
            <p>
              Reservation and enquiry records are retained only as long as reasonably required for hospitality operations and bookkeeping. To request access to, correction of, or deletion of your booking record, email{" "}
              <a href={`mailto:${restaurantInfo.email}`} className="underline font-medium text-terracotta-700">
                {restaurantInfo.email}
              </a>{" "}
              or call{" "}
              <a href={`tel:${restaurantInfo.phone}`} className="underline font-medium text-terracotta-700">
                {restaurantInfo.phoneFormatted}
              </a>.
            </p>
          </section>
        </div>
      </main>

      <Footer theme="kitchen" />
    </div>
  );
}

