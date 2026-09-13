"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Calendar, Instagram, Facebook } from "lucide-react";
import { restaurantInfo } from "@/data/restaurantInfo";
import { MagneticButton } from "@/components/common/MagneticButton";

interface FooterProps {
  onOpenReservation?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenReservation }) => {
  return (
    <footer className="bg-cream-100 border-t border-cream-300 relative overflow-hidden text-espresso-800">
      {/* Subtle rattan texture */}
      <div className="absolute inset-0 rattan-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-cream-300">
          {/* Brand Identity & Mission */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3 group inline-block">
              <div className="relative w-12 h-14 shrink-0">
                <Image
                  src="/assets/branding/tandur_logo_badge.png"
                  alt="tandùr logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <span className="font-serif text-3xl font-normal text-espresso-900 block leading-none">
                  tandùr
                </span>
                <span className="text-xs uppercase tracking-widest text-terracotta-600 font-semibold block mt-0.5">
                  Kitchen & Bar
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-espresso-600 font-light leading-relaxed max-w-sm">
              Celebrating the ancient art of live-charcoal tandoor clay cooking, artisanal stuffed kulchas, and botanical cocktail mixology in Oakville, Ontario.
            </p>

            <p className="text-xs font-serif italic text-terracotta-700">
              &ldquo;Flavours Rooted in Heritage.&rdquo;
            </p>

            {onOpenReservation && (
              <div className="pt-2">
                <MagneticButton variant="terracotta" size="sm" onClick={onOpenReservation}>
                  <Calendar className="w-3.5 h-3.5 mr-1" />
                  Reserve a Table
                </MagneticButton>
              </div>
            )}
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-luxury text-espresso-900 font-bold mb-4">
              Explore
            </h4>
            <ul className="space-y-2 text-xs uppercase tracking-wider font-medium text-espresso-600">
              <li>
                <Link href="/#menu" className="hover:text-terracotta-600 transition-colors">
                  Our Menu
                </Link>
              </li>
              <li>
                <Link href="/#signatures" className="hover:text-terracotta-600 transition-colors">
                  Chef's Signatures
                </Link>
              </li>
              <li>
                <Link href="/bar" className="hover:text-terracotta-600 transition-colors">
                  Evening Cocktail Bar
                </Link>
              </li>
              <li>
                <Link href="/catering" className="hover:text-terracotta-600 transition-colors text-terracotta-700 font-semibold">
                  Catering & Events
                </Link>
              </li>
              <li>
                <Link href="/#story" className="hover:text-terracotta-600 transition-colors">
                  Heritage & Flame
                </Link>
              </li>
              <li>
                <Link href="/#gallery" className="hover:text-terracotta-600 transition-colors">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link href="/private-dining" className="hover:text-terracotta-600 transition-colors">
                  Private Dining
                </Link>
              </li>
              <li>
                <Link href="/#location" className="hover:text-terracotta-600 transition-colors">
                  Location & Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours of Operation */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-luxury text-espresso-900 font-bold mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-terracotta-600" />
              Hours of Service
            </h4>
            <div className="space-y-2.5 text-xs text-espresso-700 font-light">
              <div>
                <span className="font-semibold text-espresso-900 block">Dine-In & Takeout</span>
                <span>Daily (Mon – Sun): 12:00 PM – 10:00 PM</span>
              </div>
              <div>
                <span className="font-semibold text-espresso-900 block">Evening Cocktail Bar</span>
                <span>Open Daily: 12:00 PM – 10:00 PM</span>
              </div>
              <div className="pt-1 text-[11px] text-emerald-700 font-medium">
                <span>✓ Open 7 Days a Week in Oakville</span>
              </div>
            </div>
          </div>

          {/* Location & Contact Info */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-luxury text-espresso-900 font-bold mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-terracotta-600" />
              Oakville Dining Room
            </h4>
            <address className="not-italic text-xs text-espresso-600 font-light leading-relaxed space-y-2">
              <p>{restaurantInfo.address.formatted}</p>
              <p className="flex items-center gap-2 pt-1">
                <Phone className="w-3.5 h-3.5 text-terracotta-600" />
                <a
                  href={`tel:${restaurantInfo.phone}`}
                  className="font-medium text-espresso-900 hover:text-terracotta-600 transition-colors"
                >
                  {restaurantInfo.phoneFormatted}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-terracotta-600" />
                <a
                  href={`mailto:${restaurantInfo.email}`}
                  className="hover:text-terracotta-600 transition-colors"
                >
                  {restaurantInfo.email}
                </a>
              </p>
            </address>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={restaurantInfo.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-cream-50 border border-cream-300 text-espresso-800 hover:text-terracotta-600 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={restaurantInfo.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-cream-50 border border-cream-300 text-espresso-800 hover:text-terracotta-600 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <span className="text-xs text-espresso-500 font-medium">@tandurkitchenandbar</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-espresso-500 font-light">
          <p>
            © {new Date().getFullYear()} tandùr Kitchen & Bar. All rights reserved. Oakville, Ontario, Canada.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/#menu" className="hover:text-terracotta-600 transition-colors">
              Menu
            </Link>
            <Link href="/private-dining" className="hover:text-terracotta-600 transition-colors">
              Catering
            </Link>
            <Link href="/#location" className="hover:text-terracotta-600 transition-colors">
              Directions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
