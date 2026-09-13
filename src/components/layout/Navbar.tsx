"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone, Calendar, BookOpen, MapPin, ChevronRight } from "lucide-react";
import { MagneticButton } from "@/components/common/MagneticButton";
import { restaurantInfo } from "@/data/restaurantInfo";

interface NavbarProps {
  onOpenReservation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenReservation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-cream-50 border-b border-cream-300 shadow-sm ${
        isScrolled ? "py-3 shadow-md" : "py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-12 shrink-0">
            <Image
              src="/assets/branding/tandur_logo_badge.png"
              alt="tandùr logo badge"
              fill
              className="object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div>
            <span className="font-serif text-2xl font-normal tracking-wide text-espresso-900 block leading-none">
              tandùr
            </span>
            <span className="text-[10px] uppercase tracking-widest text-terracotta-600 font-semibold block mt-0.5">
              Kitchen & Bar
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          <Link
            href="/#menu"
            className="text-xs uppercase tracking-luxury font-semibold text-espresso-700 hover:text-terracotta-600 transition-colors"
          >
            Menu
          </Link>
          <Link
            href="/#signatures"
            className="text-xs uppercase tracking-luxury font-semibold text-espresso-700 hover:text-terracotta-600 transition-colors"
          >
            Signatures
          </Link>
          <Link
            href="/bar"
            className="text-xs uppercase tracking-luxury font-semibold text-terracotta-700 hover:text-terracotta-800 transition-colors flex items-center gap-1 font-bold"
          >
            Craft Bar
          </Link>
          <Link
            href="/catering"
            className="text-xs uppercase tracking-luxury font-semibold text-espresso-700 hover:text-terracotta-600 transition-colors"
          >
            Catering
          </Link>
          <Link
            href="/#story"
            className="text-xs uppercase tracking-luxury font-semibold text-espresso-700 hover:text-terracotta-600 transition-colors"
          >
            Our Story
          </Link>
          <Link
            href="/#gallery"
            className="text-xs uppercase tracking-luxury font-semibold text-espresso-700 hover:text-terracotta-600 transition-colors"
          >
            Gallery
          </Link>
          <Link
            href="/private-dining"
            className="text-xs uppercase tracking-luxury font-semibold text-espresso-700 hover:text-terracotta-600 transition-colors"
          >
            Private Dining
          </Link>
          <Link
            href="/#location"
            className="text-xs uppercase tracking-luxury font-semibold text-espresso-700 hover:text-terracotta-600 transition-colors"
          >
            Find Us
          </Link>
        </nav>

        {/* Right Action CTAs */}
        <div className="hidden sm:flex items-center gap-4">
          <a
            href={`tel:${restaurantInfo.phone}`}
            className="flex items-center gap-1.5 text-xs uppercase tracking-luxury font-semibold text-espresso-800 hover:text-terracotta-600 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-terracotta-500" />
            <span>(905) 582-1253</span>
          </a>

          <MagneticButton variant="terracotta" size="sm" onClick={onOpenReservation}>
            <Calendar className="w-3.5 h-3.5 mr-1" />
            Reserve Table
          </MagneticButton>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl bg-cream-100 border border-cream-300 text-espresso-900 shadow-sm"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 bg-cream-50/98 backdrop-blur-xl z-50 p-6 flex flex-col justify-between border-t border-cream-300">
          <nav className="space-y-4 pt-4">
            <Link
              href="/#menu"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-base font-serif text-espresso-900 py-2.5 border-b border-cream-200"
            >
              <span>Our Menu</span>
              <ChevronRight className="w-4 h-4 text-terracotta-500" />
            </Link>
            <Link
              href="/#signatures"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-base font-serif text-espresso-900 py-2.5 border-b border-cream-200"
            >
              <span>Chef's Signatures</span>
              <ChevronRight className="w-4 h-4 text-terracotta-500" />
            </Link>
            <Link
              href="/bar"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-base font-serif text-terracotta-700 font-semibold py-2.5 border-b border-cream-200"
            >
              <span>Evening Cocktail Bar & Lounge</span>
              <ChevronRight className="w-4 h-4 text-terracotta-500" />
            </Link>
            <Link
              href="/catering"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-base font-serif text-espresso-900 py-2.5 border-b border-cream-200"
            >
              <span>Catering & Live Tandoor</span>
              <ChevronRight className="w-4 h-4 text-terracotta-500" />
            </Link>
            <Link
              href="/#story"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-base font-serif text-espresso-900 py-2.5 border-b border-cream-200"
            >
              <span>Heritage & Flame</span>
              <ChevronRight className="w-4 h-4 text-terracotta-500" />
            </Link>
            <Link
              href="/#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-base font-serif text-espresso-900 py-2.5 border-b border-cream-200"
            >
              <span>Atmosphere & Gallery</span>
              <ChevronRight className="w-4 h-4 text-terracotta-500" />
            </Link>
            <Link
              href="/private-dining"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-base font-serif text-espresso-900 py-2.5 border-b border-cream-200"
            >
              <span>Private Dining & Catering</span>
              <ChevronRight className="w-4 h-4 text-terracotta-500" />
            </Link>
            <Link
              href="/#location"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-base font-serif text-espresso-900 py-2.5 border-b border-cream-200"
            >
              <span>Location & Hours</span>
              <ChevronRight className="w-4 h-4 text-terracotta-500" />
            </Link>
          </nav>

          <div className="space-y-3 pt-6 border-t border-cream-300">
            <MagneticButton
              variant="terracotta"
              size="md"
              className="w-full"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Reserve Your Table
            </MagneticButton>

            <a
              href={`tel:${restaurantInfo.phone}`}
              className="flex items-center justify-center gap-2 py-3 rounded-full bg-cream-200 text-espresso-900 text-xs uppercase tracking-luxury font-semibold border border-cream-300"
            >
              <Phone className="w-4 h-4 text-terracotta-600" />
              Call (905) 582-1253
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
