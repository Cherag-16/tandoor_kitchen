"use client";

import React from "react";
import Link from "next/link";
import { Calendar, UtensilsCrossed, Wine } from "lucide-react";
import { useBooking } from "@/components/providers/BookingProvider";

export const OrderOnlineActions: React.FC = () => {
  const { openReservation } = useBooking();

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
      <button
        type="button"
        onClick={() => openReservation("kitchen")}
        className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs uppercase tracking-luxury font-semibold transition-all shadow-sm"
      >
        <Calendar className="w-3.5 h-3.5" />
        <span>Reserve a Dining Table</span>
      </button>

      <button
        type="button"
        onClick={() => openReservation("bar")}
        className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-spice-500/45 bg-cream-100 hover:bg-cream-200/75 text-espresso-900 text-xs uppercase tracking-luxury font-semibold transition-all"
      >
        <Wine className="w-3.5 h-3.5 text-terracotta-600" />
        <span>Reserve Bar &amp; Lounge</span>
      </button>

      <Link
        href="/menu"
        className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-cream-300 bg-white hover:border-terracotta-400 text-espresso-800 text-xs uppercase tracking-luxury font-semibold transition-all"
      >
        <UtensilsCrossed className="w-3.5 h-3.5 text-terracotta-600" />
        <span>Browse Kitchen Menu</span>
      </Link>
    </div>
  );
};
