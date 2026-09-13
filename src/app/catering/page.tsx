"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Sparkles,
  Users,
  Flame,
  CheckCircle2,
  Calendar,
  Clock,
  Phone,
  Mail,
  MapPin,
  Utensils,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MagneticButton } from "@/components/common/MagneticButton";
import { restaurantInfo } from "@/data/restaurantInfo";
import { ReservationModal } from "@/components/reservations/ReservationModal";

interface CateringPackage {
  id: string;
  name: string;
  pricePerPerson: number;
  minGuests: number;
  tagline: string;
  highlights: string[];
  recommendedFor: string;
  popular?: boolean;
}

const cateringPackages: CateringPackage[] = [
  {
    id: "silver",
    name: "Silver Tandoor Package",
    pricePerPerson: 38,
    minGuests: 15,
    tagline: "Essential clay-oven feasts for family reunions & corporate lunches",
    highlights: [
      "2 Charcoal Tandoori Starters (Veg & Non-Veg)",
      "2 Heritage Mains (e.g. Butter Chicken & Paneer Lababdar)",
      "Slow-simmered Daal Makhani & Jeera Pulao",
      "Handcrafted Naan & Amritsari Kulcha Baskets",
      "Traditional Gulab Jamun or Shahi Tukda",
      "Accompaniments: Mint Chutney, Sirka Onions & Raita",
    ],
    recommendedFor: "Casual gatherings, office milestone lunches, intimate birthday parties.",
  },
  {
    id: "royal",
    name: "Royal Heritage Feast",
    pricePerPerson: 48,
    minGuests: 20,
    tagline: "Our most popular signature spread with royal Awadhi & Punjabi classics",
    highlights: [
      "3 Signature Tandoor Starters (Paneer Tikka, Murgh Malai, Mutton Seekh)",
      "3 Heritage Mains (Chicken Tikka Masala, Kadhi Paneer, Dal Makhani)",
      "Slow-Dum Biryani (Murg or Subz Dum Biryani with dough seal)",
      "Assorted Breads: Garlic Naan, Butter Naan & Stuffed Kulchas",
      "2 Artisanal Desserts: Paan Ice Cream & Warm Shahi Tukda",
      "Full premium chaffing dish presentation & bio-friendly cutlery",
    ],
    recommendedFor: "Weddings, anniversary banquets, corporate galas & Diwali celebrations.",
    popular: true,
  },
  {
    id: "live-tandoor",
    name: "Live Tandoor Counter On-Site",
    pricePerPerson: 62,
    minGuests: 30,
    tagline: "The ultimate live spectacle: Our master chefs bring the 900°F tandoor to your venue",
    highlights: [
      "Dedicated live charcoal tandoor master craftsman cooking live on-site",
      "Unlimited freshly slapped, blistered Kulchas & Naans straight from the oven",
      "Live sizzling Tikka & Kebab skewers served piping hot to your guests",
      "4 Grand Mains including Lamb Rogan Josh & Paneer Lababdar",
      "Artisanal Dum Biryanis & Masala Chai station",
      "Full setup, chef attire, premium service staff & cleanup included",
    ],
    recommendedFor: "High-end private estates, wedding sangeets, luxury brand events.",
  },
];

export default function CateringPage() {
  const [selectedPackage, setSelectedPackage] = useState<string>("royal");
  const [guestCount, setGuestCount] = useState<number>(35);
  const [dietary, setDietary] = useState<string[]>(["100% Halal Meats"]);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventDate: "",
    eventTime: "18:00",
    venueAddress: "",
    serviceType: "dropoff_setup",
    specialNotes: "",
  });

  const currentPkg = cateringPackages.find((p) => p.id === selectedPackage) || cateringPackages[1];
  const estimatedTotal = currentPkg.pricePerPerson * guestCount;

  const dietaryOptions = [
    "100% Halal Meats",
    "Vegetarian Only",
    "Jain Options",
    "Gluten-Free Options",
    "Nut-Free Preparation",
  ];

  const toggleDietary = (item: string) => {
    if (dietary.includes(item)) {
      setDietary(dietary.filter((d) => d !== item));
    } else {
      setDietary([...dietary, item]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-cream-100 text-espresso-900 flex flex-col selection:bg-terracotta-500 selection:text-white">
      <Navbar onOpenReservation={() => setIsReservationOpen(true)} />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Breadcrumb Navigation */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-espresso-600 hover:text-terracotta-600 transition-colors font-semibold"
          >
            <ArrowLeft className="w-4 h-4 text-terracotta-500" />
            Back to Homepage
          </Link>
        </div>

        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-terracotta-100/80 border border-terracotta-300/60 text-terracotta-800 text-xs font-semibold tracking-luxury uppercase mb-4 shadow-sm">
            <Flame className="w-3.5 h-3.5 text-terracotta-600" />
            <span>Tandùr Catering & Live Events</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-espresso-900 font-normal tracking-tight mb-4">
            Catering & Live Tandoor Service
          </h1>

          <p className="text-sm sm:text-base text-espresso-700 font-light leading-relaxed">
            Bring the authentic aroma of our live charcoal clay ovens directly to your celebration in Oakville,
            Mississauga, Burlington, and across the Greater Toronto Area.
          </p>
        </div>

        {/* Package Selection Cards */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <span className="text-[10px] uppercase tracking-widestPlus text-terracotta-600 font-semibold block mb-1">
              Step 1
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-espresso-900 font-normal">
              Select Your Catering Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {cateringPackages.map((pkg) => {
              const isSelected = pkg.id === selectedPackage;
              return (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg.id)}
                  className={`p-8 rounded-3xl cursor-pointer transition-all duration-300 flex flex-col justify-between relative border ${
                    isSelected
                      ? "bg-cream-50 border-terracotta-500 ring-2 ring-terracotta-500 shadow-2xl scale-[1.02]"
                      : "bg-cream-50/80 border-cream-300 hover:border-terracotta-300 hover:shadow-luxury"
                  }`}
                >
                  {pkg.popular && (
                    <span className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-terracotta-600 text-white text-[10px] uppercase tracking-luxury font-bold shadow-md">
                      Most Popular
                    </span>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-serif text-xl sm:text-2xl text-espresso-900 font-normal">
                        {pkg.name}
                      </h3>
                      <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center border-terracotta-500">
                        {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-terracotta-600" />}
                      </div>
                    </div>

                    <p className="text-xs text-espresso-600 font-light mb-4">
                      {pkg.tagline}
                    </p>

                    <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-cream-200">
                      <span className="font-serif text-4xl text-terracotta-700 font-semibold">
                        ${pkg.pricePerPerson}
                      </span>
                      <span className="text-xs text-espresso-500 font-light">/ guest</span>
                    </div>

                    <div className="space-y-2.5 text-xs text-espresso-800">
                      {pkg.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-500 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-cream-200">
                    <p className="text-[11px] text-espresso-500 font-light italic">
                      Best for: {pkg.recommendedFor}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Guest Count Slider & Real-time Quote */}
        <div className="p-8 sm:p-10 rounded-3xl bg-cream-50 border border-cream-300 shadow-luxury mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-[10px] uppercase tracking-widestPlus text-terracotta-600 font-semibold block mb-1">
                  Step 2
                </span>
                <h3 className="font-serif text-2xl text-espresso-900 font-normal">
                  Estimated Guest Count: <span className="font-bold text-terracotta-700">{guestCount} Guests</span>
                </h3>
                <p className="text-xs text-espresso-600 font-light mt-1">
                  Slide to adjust your expected headcount (Minimum {currentPkg.minGuests} guests).
                </p>
              </div>

              <input
                type="range"
                min={currentPkg.minGuests}
                max={250}
                step={5}
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full h-2 bg-cream-300 rounded-lg appearance-none cursor-pointer accent-terracotta-600"
              />

              <div className="flex justify-between text-[11px] text-espresso-500 font-light">
                <span>{currentPkg.minGuests} Guests (Min)</span>
                <span>50 Guests</span>
                <span>100 Guests</span>
                <span>200+ Guests</span>
              </div>

              {/* Dietary preferences */}
              <div className="pt-2">
                <span className="text-xs font-semibold text-espresso-800 block mb-2">
                  Dietary Accommodations:
                </span>
                <div className="flex flex-wrap gap-2">
                  {dietaryOptions.map((opt) => {
                    const isChecked = dietary.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => toggleDietary(opt)}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                          isChecked
                            ? "bg-terracotta-600 text-white shadow-sm"
                            : "bg-cream-100 hover:bg-cream-200 text-espresso-700 border border-cream-300"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Estimated Quote Box */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-cream-100 border border-terracotta-400/30 text-center flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-luxury text-terracotta-700 font-bold block mb-1">
                  Estimated Food Total
                </span>
                <div className="font-serif text-4xl sm:text-5xl text-espresso-900 font-bold mb-2">
                  ${estimatedTotal.toLocaleString()}
                </div>
                <p className="text-xs text-espresso-600 font-light">
                  Based on {guestCount} guests × ${currentPkg.pricePerPerson} ({currentPkg.name})
                </p>
              </div>

              <div className="pt-4 border-t border-cream-300 mt-4 text-[11px] text-espresso-500 space-y-1">
                <p>✓ Chafing dishes, warmers & serving utensils included</p>
                <p>✓ Taxes, delivery & service staffing quoted upon address verification</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order / Inquiry Form */}
        <div className="max-w-3xl mx-auto rounded-3xl bg-cream-50 border border-cream-300 p-8 sm:p-12 shadow-luxury">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-3xl text-espresso-900 font-normal">
                Catering Request Received!
              </h3>
              <p className="text-sm text-espresso-700 font-light max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-espresso-900 font-medium">{formData.name}</strong>. Our head catering coordinator will review your request for <strong>{guestCount} guests</strong> and call you at <strong>{formData.phone}</strong> within 4 hours.
              </p>
              <div className="p-4 rounded-2xl bg-cream-100 border border-cream-300 inline-block text-xs text-espresso-800 text-left space-y-1">
                <p><strong>Package:</strong> {currentPkg.name} (${currentPkg.pricePerPerson}/guest)</p>
                <p><strong>Estimated Total:</strong> ${estimatedTotal.toLocaleString()}</p>
                <p><strong>Event Date:</strong> {formData.eventDate || "Date to be confirmed"}</p>
              </div>
              <div className="pt-4">
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs uppercase tracking-luxury text-terracotta-700 font-semibold hover:underline"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="text-center mb-6">
                <span className="text-[10px] uppercase tracking-widestPlus text-terracotta-600 font-semibold block mb-1">
                  Step 3
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-espresso-900 font-normal">
                  Reserve Your Event Date & Contact Info
                </h3>
                <p className="text-xs text-espresso-600 font-light mt-1">
                  No immediate payment required. We will confirm menu details, timing, and custom options with you.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-luxury text-espresso-800 block mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jaspreet Gill"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-cream-100 border border-cream-300 text-espresso-900 text-sm focus:outline-none focus:border-terracotta-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-luxury text-espresso-800 block mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. (905) 555-0199"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-cream-100 border border-cream-300 text-espresso-900 text-sm focus:outline-none focus:border-terracotta-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-luxury text-espresso-800 block mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. jgill@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-cream-100 border border-cream-300 text-espresso-900 text-sm focus:outline-none focus:border-terracotta-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-luxury text-espresso-800 block mb-1.5">
                    Target Event Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-cream-100 border border-cream-300 text-espresso-900 text-sm focus:outline-none focus:border-terracotta-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-luxury text-espresso-800 block mb-1.5">
                  Venue / Delivery Address (City & Street)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Private Residence, Oakville, ON or Banquet Hall name"
                  value={formData.venueAddress}
                  onChange={(e) => setFormData({ ...formData, venueAddress: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-cream-100 border border-cream-300 text-espresso-900 text-sm focus:outline-none focus:border-terracotta-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-luxury text-espresso-800 block mb-1.5">
                  Special Requests & Specific Dishes
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your favorite tandoori items, spice tolerance, or celebration notes..."
                  value={formData.specialNotes}
                  onChange={(e) => setFormData({ ...formData, specialNotes: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-cream-100 border border-cream-300 text-espresso-900 text-sm focus:outline-none focus:border-terracotta-500 resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white font-semibold text-xs uppercase tracking-luxury shadow-luxury transition-all duration-200"
                >
                  Submit Catering Request • Estimated Quote ${estimatedTotal.toLocaleString()}
                </button>
              </div>

              <div className="flex items-center justify-center gap-6 pt-2 text-xs text-espresso-600">
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-terracotta-600" />
                  <span>Call Catering Desk: (905) 582-1253</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-terracotta-600" />
                  <span>events@tandurkitchenandbar.ca</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </main>

      <Footer onOpenReservation={() => setIsReservationOpen(true)} />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </div>
  );
}
