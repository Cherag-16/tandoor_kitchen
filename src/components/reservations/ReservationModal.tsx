"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, Users, CheckCircle2, Sparkles, Utensils } from "lucide-react";
import confetti from "canvas-confetti";
import { MagneticButton } from "@/components/common/MagneticButton";
import { restaurantInfo } from "@/data/restaurantInfo";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<"form" | "confirmed">("form");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "2 Guests",
    date: new Date().toISOString().split("T")[0],
    time: "18:30",
    seating: "Main Dining Room",
    notes: "",
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("confirmed");

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#9E4B2F", "#BA8F4D", "#FAF6F0", "#CA7956"],
      });
    } catch {
      // ignore
    }
  };

  const handleReset = () => {
    setStep("form");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-espresso-900/80 backdrop-blur-md">
        {/* Backdrop click */}
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative max-w-lg w-full bg-cream-50 rounded-3xl overflow-hidden shadow-2xl border border-cream-300 z-10 p-6 sm:p-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-cream-200 hover:bg-cream-300 text-espresso-900 flex items-center justify-center transition-colors"
            aria-label="Close reservation"
          >
            <X className="w-5 h-5" />
          </button>

          {step === "form" ? (
            <div>
              <div className="text-center mb-6">
                <span className="text-[10px] uppercase tracking-widestPlus text-terracotta-600 font-bold block mb-1">
                  Table Booking
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-espresso-900 font-normal">
                  Reserve Your Table
                </h3>
                <p className="text-xs text-espresso-600 font-light mt-1">
                  Oakville, Ontario • Open 7 Days for Lunch & Dinner
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Date & Time */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-luxury text-espresso-700 font-semibold mb-1">
                      Date
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-luxury text-espresso-700 font-semibold mb-1">
                      Time Slot
                    </label>
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500"
                    >
                      <option value="11:30">11:30 AM (Lunch)</option>
                      <option value="12:30">12:30 PM (Lunch)</option>
                      <option value="13:30">1:30 PM (Lunch)</option>
                      <option value="17:00">5:00 PM (Dinner)</option>
                      <option value="18:00">6:00 PM (Dinner)</option>
                      <option value="18:30">6:30 PM (Dinner)</option>
                      <option value="19:30">7:30 PM (Dinner)</option>
                      <option value="20:30">8:30 PM (Dinner)</option>
                      <option value="21:30">9:30 PM (Dinner / Bar)</option>
                    </select>
                  </div>
                </div>

                {/* Guests & Seating */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-luxury text-espresso-700 font-semibold mb-1">
                      Guests
                    </label>
                    <select
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500"
                    >
                      <option value="1 Guest">1 Guest</option>
                      <option value="2 Guests">2 Guests</option>
                      <option value="3 Guests">3 Guests</option>
                      <option value="4 Guests">4 Guests</option>
                      <option value="5-6 Guests">5-6 Guests</option>
                      <option value="7-10 Guests">7-10 Guests</option>
                      <option value="10+ Guests">10+ Guests (Large Party)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-luxury text-espresso-700 font-semibold mb-1">
                      Seating Area
                    </label>
                    <select
                      value={formData.seating}
                      onChange={(e) => setFormData({ ...formData, seating: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500"
                    >
                      <option value="Main Dining Room">Main Dining Room</option>
                      <option value="Cocktail Bar Lounge">Cocktail Bar Lounge</option>
                      <option value="Private Booth">Private Booth</option>
                    </select>
                  </div>
                </div>

                {/* Guest Contact Details */}
                <div>
                  <label className="block text-[11px] uppercase tracking-luxury text-espresso-700 font-semibold mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-luxury text-espresso-700 font-semibold mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(905) 555-0123"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-luxury text-espresso-700 font-semibold mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="sarah@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-luxury text-espresso-700 font-semibold mb-1">
                    Special Requests / Dietary Notes
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Birthday, anniversary, allergies (e.g. nut-free, gluten-free)..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <MagneticButton variant="terracotta" size="md" className="w-full">
                    Confirm Reservation
                  </MagneticButton>
                </div>
              </form>
            </div>
          ) : (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <span className="text-[10px] uppercase tracking-widestPlus text-terracotta-600 font-bold block mb-1">
                Booking Confirmed
              </span>
              <h3 className="font-serif text-3xl text-espresso-900 font-normal mb-2">
                We Look Forward to Welcoming You
              </h3>
              <p className="text-xs text-espresso-600 font-light max-w-sm mx-auto mb-6">
                Your reservation for <strong className="font-medium text-espresso-900">{formData.guests}</strong> on{" "}
                <strong className="font-medium text-espresso-900">{formData.date}</strong> at{" "}
                <strong className="font-medium text-espresso-900">{formData.time}</strong> has been received. A confirmation has been sent to {formData.email}.
              </p>

              <div className="p-4 rounded-2xl bg-cream-100 border border-cream-300 text-left text-xs text-espresso-700 space-y-1.5 mb-6 max-w-sm mx-auto">
                <p><strong>Location:</strong> {restaurantInfo.address.formatted}</p>
                <p><strong>Contact:</strong> {restaurantInfo.phoneFormatted}</p>
                <p><strong>Area:</strong> {formData.seating}</p>
              </div>

              <MagneticButton variant="cream" size="sm" onClick={handleReset}>
                Done
              </MagneticButton>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
