"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Sparkles, Building2, Users } from "lucide-react";
import confetti from "canvas-confetti";
import { MagneticButton } from "@/components/common/MagneticButton";
import { restaurantInfo } from "@/data/restaurantInfo";

interface PrivateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivateEventModal: React.FC<PrivateEventModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    eventType: "Corporate Dinner",
    guestCount: "20-30 Guests",
    eventDate: "",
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
    setSubmitted(true);
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#9E4B2F", "#BA8F4D", "#FAF6F0"],
      });
    } catch {
      // ignore
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-espresso-900/80 backdrop-blur-md">
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative max-w-xl w-full bg-cream-50 rounded-3xl overflow-hidden shadow-2xl border border-cream-300 z-10 p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-cream-200 hover:bg-cream-300 text-espresso-900 flex items-center justify-center transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {!submitted ? (
            <div>
              <div className="text-center mb-6">
                <span className="text-[10px] uppercase tracking-widestPlus text-terracotta-600 font-bold block mb-1">
                  Bespoke Gatherings
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-espresso-900 font-normal">
                  Private Events & Catering
                </h3>
                <p className="text-xs text-espresso-600 font-light mt-1">
                  Celebrate anniversaries, corporate milestones, and weddings with custom menus.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-luxury text-espresso-700 font-semibold mb-1">
                      Event Type
                    </label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500"
                    >
                      <option value="Corporate Dinner">Corporate Dinner / Luncheon</option>
                      <option value="Anniversary or Birthday">Anniversary or Birthday</option>
                      <option value="Wedding / Reception">Wedding / Sangeet Reception</option>
                      <option value="Full Restaurant Buyout">Full Restaurant Buyout</option>
                      <option value="Off-Site Catering">Off-Site Luxury Catering</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-luxury text-espresso-700 font-semibold mb-1">
                      Guest Count
                    </label>
                    <select
                      value={formData.guestCount}
                      onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500"
                    >
                      <option value="12-20 Guests">12 – 20 Guests</option>
                      <option value="20-35 Guests">20 – 35 Guests</option>
                      <option value="35-50 Guests">35 – 50 Guests</option>
                      <option value="50-80 Guests">50 – 80 Guests</option>
                      <option value="80+ Guests">80+ Guests (Full Buyout)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-luxury text-espresso-700 font-semibold mb-1">
                      Target Date
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-luxury text-espresso-700 font-semibold mb-1">
                      Company / Organization (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Scotiabank, Tech Co."
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-luxury text-espresso-700 font-semibold mb-1">
                      Contact Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500"
                    />
                  </div>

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
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-luxury text-espresso-700 font-semibold mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-luxury text-espresso-700 font-semibold mb-1">
                    Event Vision / Dietary Preferences
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Tell us about the occasion, live tandoor station requests, bar package, or dietary needs..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-cream-300 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <MagneticButton variant="terracotta" size="md" className="w-full">
                    Submit Event Inquiry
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
                Inquiry Received
              </span>
              <h3 className="font-serif text-3xl text-espresso-900 font-normal mb-2">
                Thank You, {formData.name}
              </h3>
              <p className="text-xs text-espresso-600 font-light max-w-sm mx-auto mb-6 leading-relaxed">
                Our Private Events Director will review your request for {formData.guestCount} on {formData.eventDate} and contact you within 24 hours with custom menu packages.
              </p>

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
