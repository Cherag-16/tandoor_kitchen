"use client";

import React from "react";
import { MapPin, Phone, Clock, Navigation, Car, Sparkles, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MagneticButton } from "@/components/common/MagneticButton";
import { restaurantInfo } from "@/data/restaurantInfo";

interface LocationHoursProps {
  onOpenReservation?: () => void;
}

export const LocationHours: React.FC<LocationHoursProps> = ({ onOpenReservation }) => {
  return (
    <section id="location" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative">
      <SectionHeading
        subtitle="Visit Tandùr"
        title="Location & Hours"
        description="Conveniently situated in Oakville, Ontario. Visit us for lunch, evening dining, or cocktails at our marble bar counter."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left Information Cards */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          {/* Address Card */}
          <div className="p-8 rounded-3xl bg-cream-50 border border-cream-300 shadow-luxury">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 rounded-2xl bg-terracotta-100 text-terracotta-700 shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-luxury text-terracotta-600 font-bold block mb-1">
                  Our Address
                </span>
                <h3 className="font-serif text-xl text-espresso-900 font-medium leading-snug">
                  {restaurantInfo.legalName}
                </h3>
                <p className="text-sm text-espresso-800 font-normal mt-1">
                  {restaurantInfo.address.street}, {restaurantInfo.address.suite}
                </p>
                <p className="text-sm text-espresso-700 font-light">
                  {restaurantInfo.address.city}, {restaurantInfo.address.province} {restaurantInfo.address.postalCode}
                </p>
                <p className="text-xs text-espresso-500 font-light mt-1">
                  Oakville / Halton Region, Ontario, Canada
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-cream-200 flex flex-wrap items-center gap-3">
              <a
                href={restaurantInfo.socials.googleDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs uppercase tracking-luxury font-semibold shadow-sm transition-all duration-200 hover:shadow-md"
              >
                <Navigation className="w-3.5 h-3.5" />
                Get Driving Directions
              </a>

              <a
                href={restaurantInfo.socials.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-luxury font-semibold text-espresso-700 hover:text-terracotta-600 transition-colors py-2 px-3"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Contact & Hours Card */}
          <div className="p-8 rounded-3xl bg-cream-50 border border-cream-300 shadow-luxury">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-terracotta-100 text-terracotta-700 shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-luxury text-terracotta-600 font-bold block">
                    Google Maps Operating Hours
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold uppercase tracking-wider">
                    Open 7 Days
                  </span>
                </div>

                <div className="space-y-2 mt-3">
                  {restaurantInfo.hours.map((h, i) => (
                    <div key={i} className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-espresso-800 font-medium">{h.label}</span>
                      <span className="text-terracotta-700 font-semibold">{h.display}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-cream-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-terracotta-600" />
                <a
                  href={`tel:${restaurantInfo.phone}`}
                  className="text-sm font-semibold text-espresso-900 hover:text-terracotta-600 transition-colors"
                >
                  {restaurantInfo.phoneFormatted}
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs text-espresso-500">
                <Car className="w-4 h-4 text-espresso-400" />
                <span>Complimentary Plaza Parking</span>
              </div>
            </div>
          </div>

          {/* Reserve CTA Card */}
          {onOpenReservation && (
            <div className="p-6 rounded-3xl bg-cream-100 border border-terracotta-400/30 flex items-center justify-between gap-4">
              <div>
                <h4 className="font-serif text-lg text-espresso-900 font-medium">
                  Planning an Evening?
                </h4>
                <p className="text-xs text-espresso-600 font-light">
                  Reserve your table online for guaranteed seating.
                </p>
              </div>
              <MagneticButton variant="terracotta" size="sm" onClick={onOpenReservation}>
                Book Table
              </MagneticButton>
            </div>
          )}
        </div>

        {/* Right Embedded Interactive Google Map */}
        <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-cream-300 shadow-luxury bg-cream-200 min-h-[420px] relative flex flex-col">
          <iframe
            title="Tandùr Kitchen & Bar Oakville Location Map"
            src="https://maps.google.com/maps?q=Tandur+Kitchen+and+Bar,+2501+Third+Line+Unit+D4,+Oakville,+ON+L6M+5A9,+Canada&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "440px" }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full flex-1 rounded-3xl"
          />
        </div>
      </div>
    </section>
  );
};
