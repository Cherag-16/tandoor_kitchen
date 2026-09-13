"use client";

import React from "react";
import { Star, Quote, CheckCircle2, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { testimonials } from "@/data/galleryData";
import { restaurantInfo } from "@/data/restaurantInfo";

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative bg-cream-100/60 rounded-[3rem] my-12 border border-cream-300">
      <SectionHeading
        subtitle="Patron Voices"
        title="Original Reviews from Our Table"
        description="Authentic feedback and memories shared by our valued guests on Google Maps in Oakville, Ontario."
      />

      {/* Google Rating Banner */}
      <div className="flex flex-wrap items-center justify-center gap-6 mb-12 p-4 rounded-2xl bg-cream-50 border border-cream-300 shadow-sm max-w-xl mx-auto text-center">
        <div className="flex items-center gap-2">
          <span className="font-serif text-3xl font-bold text-espresso-900">4.8</span>
          <div>
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-[11px] text-espresso-600 font-medium block">
              Google Rating • 360+ Reviews
            </span>
          </div>
        </div>

        <div className="h-8 w-px bg-cream-300 hidden sm:block" />

        <a
          href={restaurantInfo.socials.googleMaps}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-luxury font-semibold text-terracotta-700 hover:text-terracotta-900 transition-colors"
        >
          <span>Read All Google Reviews</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="p-8 rounded-3xl bg-cream-50 border border-cream-300 shadow-luxury flex flex-col justify-between relative group hover:shadow-card-hover transition-all duration-300"
          >
            <Quote className="w-10 h-10 text-terracotta-400/20 absolute top-6 right-6 pointer-events-none" />

            <div>
              {/* Star Rating & Source */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex text-amber-500">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-medium px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200">
                  <CheckCircle2 className="w-3 h-3" />
                  Google Verified Review
                </span>
              </div>

              {/* Review Text */}
              <p className="font-serif text-base sm:text-lg text-espresso-900 font-normal leading-relaxed italic mb-6">
                &ldquo;{item.review}&rdquo;
              </p>
            </div>

            <div className="pt-4 border-t border-cream-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif text-base text-espresso-900 font-semibold">
                    {item.name}
                  </h4>
                  <p className="text-xs text-espresso-500 font-light">
                    {item.location}
                  </p>
                </div>
                <span className="text-[11px] px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-700 font-medium tracking-wide self-start sm:self-auto">
                  {item.dish}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
