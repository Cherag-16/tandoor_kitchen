"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail, Clock, Calendar, Instagram, Facebook } from "lucide-react";
import { restaurantInfo } from "@/data/restaurantInfo";
import { useBooking } from "@/components/providers/BookingProvider";
import { trackEvent } from "@/lib/analytics";

interface FooterProps {
  onOpenReservation?: () => void;
  theme?: "kitchen" | "bar";
}

export const Footer: React.FC<FooterProps> = ({ onOpenReservation, theme }) => {
  const pathname = usePathname() || "/";
  const isBar = theme ? theme === "bar" : pathname.startsWith("/bar");
  const { openReservation } = useBooking();

  const handleReserve = () => {
    if (onOpenReservation) onOpenReservation();
    else openReservation(isBar ? "bar" : "kitchen");
  };

  return (
    <footer
      className={`border-t relative overflow-hidden ${
        isBar
          ? "bg-bar-obsidian border-bar-brass/20 text-bar-muted"
          : "bg-cream-100 border-cream-300 text-espresso-700"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 relative z-10">
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7 lg:gap-8 pb-8 border-b ${
            isBar ? "border-bar-brass/15" : "border-cream-300"
          }`}
        >
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link href={isBar ? "/bar" : "/"} className="inline-flex items-center gap-3.5">
              <div className="relative w-14 h-16 shrink-0">
                <Image
                  src="/assets/branding/tandur_logo_badge.png"
                  alt="tandùr logo"
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
              <div>
                <span
                  className={`font-serif text-3xl sm:text-4xl font-normal block leading-none ${
                    isBar ? "text-bar-parchment" : "text-espresso-900"
                  }`}
                >
                  tandùr
                </span>
                <span
                  className={`text-[11px] uppercase tracking-widest font-semibold block mt-1 ${
                    isBar ? "text-bar-brass" : "text-terracotta-600"
                  }`}
                >
                  {isBar ? "Craft Bar & Lounge" : "Kitchen & Bar"}
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm font-light leading-relaxed max-w-sm">
              {isBar ? restaurantInfo.barDescription : restaurantInfo.description}
            </p>

            <button
              type="button"
              onClick={handleReserve}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-luxury font-semibold transition-all ${
                isBar
                  ? "bg-bar-brass hover:bg-bar-amber text-bar-obsidian"
                  : "bg-terracotta-600 hover:bg-terracotta-700 text-white"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{isBar ? "Reserve Bar Seat" : "Reserve a Table"}</span>
            </button>
          </div>

          {/* Kitchen & Bar Links */}
          <div className="lg:col-span-2 space-y-2.5">
            <h4
              className={`text-xs uppercase tracking-luxury font-bold mb-3 ${
                isBar ? "text-bar-parchment" : "text-espresso-900"
              }`}
            >
              Kitchen
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="/" className="hover:underline">
                  Kitchen Homepage
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:underline">
                  Dining Menu
                </Link>
              </li>
              <li>
                <Link href="/promotions" className="hover:underline">
                  Promotions &amp; Offers
                </Link>
              </li>
              <li>
                <Link href="/catering" className="hover:underline">
                  Catering &amp; Live Tandoor
                </Link>
              </li>
              <li>
                <Link href="/group-dining" className="hover:underline">
                  Group Dining
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <h4
              className={`text-xs uppercase tracking-luxury font-bold mb-3 ${
                isBar ? "text-bar-parchment" : "text-espresso-900"
              }`}
            >
              Craft Bar
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="/bar" className="hover:underline">
                  Bar & Lounge Experience
                </Link>
              </li>
              <li>
                <Link href="/bar/menu" className="hover:underline">
                  Cocktails, Mocktails & Spirits
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">
                  Location &amp; Contact
                </Link>
              </li>
              <li>
                <a
                  href={restaurantInfo.socials.googleReview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Write a Google Review
                </a>
              </li>
              <li>
                <Link href="/admin" className="hover:underline opacity-70">
                  Staff Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours & Contact */}
          <div className="lg:col-span-4 space-y-3">
            <h4
              className={`text-xs uppercase tracking-luxury font-bold mb-3 flex items-center gap-2 ${
                isBar ? "text-bar-parchment" : "text-espresso-900"
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Oakville Location & Hours</span>
            </h4>
            <div className="text-xs space-y-1.5 font-light">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{restaurantInfo.address.formatted}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>Monday – Sunday: 12:00 PM – 10:00 PM</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <a
                  href={`tel:${restaurantInfo.phone}`}
                  onClick={() => trackEvent("phone_click", { location: "footer" })}
                  className="font-medium hover:underline"
                >
                  {restaurantInfo.phoneFormatted}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <a href={`mailto:${restaurantInfo.email}`} className="hover:underline">
                  {restaurantInfo.email}
                </a>
              </p>
            </div>

            <div className="pt-2 flex items-center gap-2.5">
              <a
                href={restaurantInfo.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                  isBar
                    ? "border-bar-brass/30 text-bar-parchment hover:border-bar-brass"
                    : "border-cream-300 bg-cream-50 text-espresso-900 hover:border-terracotta-500"
                }`}
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={restaurantInfo.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                  isBar
                    ? "border-bar-brass/30 text-bar-parchment hover:border-bar-brass"
                    : "border-cream-300 bg-cream-50 text-espresso-900 hover:border-terracotta-500"
                }`}
              >
                <Facebook className="w-4 h-4" />
              </a>
              <span className="text-xs">@tandurkitchenandbar</span>
            </div>
          </div>
        </div>

        {/* Legal & Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px]">
          <p>
            © {new Date().getFullYear()} {restaurantInfo.legalName}. Oakville, Ontario, Canada.
          </p>
          <p className="opacity-80 text-center">
            {isBar ? restaurantInfo.responsibleDrinkingNotice : restaurantInfo.allergenNotice}
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <Link href="/privacy-policy" className="hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:underline">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
