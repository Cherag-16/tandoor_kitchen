"use client";

import React from "react";
import { MapPin, Phone, Clock, Navigation, Car, MessageSquarePlus } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MagneticButton } from "@/components/common/MagneticButton";
import { restaurantInfo } from "@/data/restaurantInfo";
import { useBooking } from "@/components/providers/BookingProvider";
import { trackEvent } from "@/lib/analytics";

interface LocationHoursProps {
  onOpenReservation?: () => void;
}

export const LocationHours: React.FC<LocationHoursProps> = ({ onOpenReservation }) => {
  const { openReservation } = useBooking();

  const handleBook = () => {
    if (onOpenReservation) onOpenReservation();
    else openReservation("kitchen");
  };

  return (
    <section
      id="location"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative"
    >
      <SectionHeading
        subtitle="Visit Tandùr"
        title="Oakville Location & Hours"
        description="Visit us at Third Line in Oakville for lunch, dinner, catering pickups, or evening cocktails."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
          <div className="p-6 rounded-3xl bg-cream-50 border border-cream-300 shadow-luxury">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-2.5 rounded-xl bg-terracotta-100 text-terracotta-700 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-luxury text-terracotta-600 font-bold block mb-1">
                  Address
                </span>
                <h3 className="font-serif text-xl text-espresso-900 font-medium">
                  {restaurantInfo.legalName}
                </h3>
                <p className="text-sm text-espresso-800 mt-1">
                  {restaurantInfo.address.street}, {restaurantInfo.address.suite}
                </p>
                <p className="text-sm text-espresso-700 font-light">
                  {restaurantInfo.address.city}, {restaurantInfo.address.province}{" "}
                  {restaurantInfo.address.postalCode}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-cream-200 flex flex-wrap items-center gap-3">
              <a
                href={restaurantInfo.socials.googleDirections}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("directions_click", { section: "location" })}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs uppercase tracking-luxury font-semibold transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>

              <a
                href={restaurantInfo.socials.googleReview}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-luxury font-semibold text-terracotta-700 hover:text-terracotta-900 py-2 px-2"
              >
                <MessageSquarePlus className="w-3.5 h-3.5" />
                <span>Leave a Review</span>
              </a>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-cream-50 border border-cream-300 shadow-luxury">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-2.5 rounded-xl bg-terracotta-100 text-terracotta-700 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-luxury text-terracotta-600 font-bold">
                    Hours of Operation
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold uppercase">
                    Open 7 Days
                  </span>
                </div>
                <div className="space-y-1.5">
                  {restaurantInfo.hours.map((h) => (
                    <div key={h.label} className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-espresso-800 font-medium">{h.label}</span>
                      <span className="text-terracotta-700 font-semibold">{h.display}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-cream-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <a
                href={`tel:${restaurantInfo.phone}`}
                onClick={() => trackEvent("phone_click", { section: "location" })}
                className="inline-flex items-center gap-2 text-sm font-semibold text-espresso-900 hover:text-terracotta-600"
              >
                <Phone className="w-4 h-4 text-terracotta-600" />
                <span>{restaurantInfo.phoneFormatted}</span>
              </a>
              <div className="flex items-center gap-1.5 text-xs text-espresso-500">
                <Car className="w-4 h-4 text-espresso-400" />
                <span>Complimentary Plaza Parking</span>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-cream-100 border border-terracotta-400/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="font-serif text-lg text-espresso-900 font-medium">
                Planning an Evening?
              </h4>
              <p className="text-xs text-espresso-600 font-light">
                Request a dining table or bar seat online.
              </p>
            </div>
            <MagneticButton variant="terracotta" size="sm" onClick={handleBook}>
              Reserve
            </MagneticButton>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-cream-300 shadow-luxury bg-cream-200 min-h-[280px] sm:min-h-[380px] flex flex-col">
          <iframe
            title="Tandùr Kitchen & Bar Oakville Location Map"
            src="https://maps.google.com/maps?q=Tandur+Kitchen+and+Bar,+2501+Third+Line+Unit+D4,+Oakville,+ON+L6M+5A9,+Canada&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full flex-1 min-h-[280px] sm:min-h-[380px]"
          />
        </div>
      </div>
    </section>
  );
};
