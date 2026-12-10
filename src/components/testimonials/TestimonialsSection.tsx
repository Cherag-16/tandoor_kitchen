"use client";

import React from "react";
import { Star, Quote, CheckCircle2, ExternalLink, MessageSquarePlus } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { testimonials } from "@/data/galleryData";
import { restaurantInfo } from "@/data/restaurantInfo";

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
    >
      <div className="bg-cream-50/90 rounded-[2rem] p-6 sm:p-10 border border-cream-300 shadow-luxury">
        <SectionHeading
          subtitle="Verified Guest Voices"
          title="Reviews From Our Table"
          description="Genuine feedback shared by Oakville diners — and invite us into your celebration by leaving a review after your visit."
        />

        {/* Google Rating Bar + Direct Review Link */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-8 p-4 sm:px-6 rounded-2xl bg-cream-100 border border-cream-300 max-w-2xl mx-auto text-center">
          <div className="flex items-center gap-3">
            <span className="font-serif text-3xl font-bold text-espresso-900">
              {restaurantInfo.rating.score}
            </span>
            <div className="text-left">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-[11px] text-espresso-600 font-medium block">
                {restaurantInfo.rating.source} • {restaurantInfo.rating.reviewCount}+ Votes
              </span>
            </div>
          </div>

          <div className="h-8 w-px bg-cream-300 hidden sm:block" />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={restaurantInfo.socials.googleReview}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs uppercase tracking-luxury font-semibold shadow-sm transition-colors"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              <span>Write a Google Review</span>
            </a>

            <a
              href={restaurantInfo.socials.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-luxury font-semibold text-terracotta-700 hover:text-terracotta-900 transition-colors px-2 py-1"
            >
              <span>Read All Reviews</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-cream-300 shadow-sm flex flex-col justify-between relative"
            >
              <Quote className="w-8 h-8 text-terracotta-400/20 absolute top-5 right-5 pointer-events-none" />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex text-amber-500">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    {item.breakdown && (
                      <span className="text-[11px] text-espresso-500 font-medium">
                        {item.breakdown}
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-semibold px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3" />
                    {item.source || "Google Review"}
                  </span>
                </div>

                <p className="font-serif text-base sm:text-lg text-espresso-900 leading-relaxed italic mb-5">
                  &ldquo;{item.review}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-cream-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-base text-espresso-900 font-semibold">
                    {item.name}
                  </h3>
                  <p className="text-xs text-espresso-500 font-light">{item.location}</p>
                </div>
                <span className="text-[11px] px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-700 font-medium self-start sm:self-auto">
                  {item.dish}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Review Invitation */}
        <div className="mt-7 text-center">
          <p className="text-xs text-espresso-600 font-light">
            Dined with us recently in Oakville?{" "}
            <a
              href={restaurantInfo.socials.googleReview}
              target="_blank"
              rel="noopener noreferrer"
              className="text-terracotta-700 font-semibold underline hover:text-terracotta-900"
            >
              Share your experience on Google
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
};
