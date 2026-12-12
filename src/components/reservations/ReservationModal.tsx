"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, CheckCircle2, AlertCircle, Phone, Mail, Wine, UtensilsCrossed } from "lucide-react";
import { reservationSchema, ReservationInput } from "@/lib/validations/bookings";
import { restaurantInfo } from "@/data/restaurantInfo";
import { trackEvent } from "@/lib/analytics";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultExperience?: "kitchen" | "bar";
}

const TIME_SLOTS = [
  { value: "12:00", label: "12:00 PM (Lunch)" },
  { value: "13:00", label: "1:00 PM (Lunch)" },
  { value: "14:00", label: "2:00 PM (Lunch)" },
  { value: "17:00", label: "5:00 PM (Dinner)" },
  { value: "18:00", label: "6:00 PM (Dinner)" },
  { value: "18:30", label: "6:30 PM (Dinner)" },
  { value: "19:30", label: "7:30 PM (Dinner / Bar)" },
  { value: "20:30", label: "8:30 PM (Dinner / Bar)" },
  { value: "21:15", label: "9:15 PM (Evening Bar)" },
];

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  onClose,
  defaultExperience = "kitchen",
}) => {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<{
    referenceId: string;
    emailWarning?: string;
    snapshot: ReservationInput;
  } | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReservationInput>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      date: today,
      time: defaultExperience === "bar" ? "19:30" : "18:30",
      partySize: 2,
      experience: defaultExperience,
      seatingPreference:
        defaultExperience === "bar" ? "Bar Counter" : "Main Dining Room",
      specialRequests: "",
      _gotcha: "",
    },
  });

  const experience = watch("experience");
  const isBar = experience === "bar";

  useEffect(() => {
    if (!isOpen) return;
    setValue("experience", defaultExperience);
    setValue("seatingPreference", defaultExperience === "bar" ? "Bar Counter" : "Main Dining Room");
    setValue("time", defaultExperience === "bar" ? "19:30" : "18:30");
    trackEvent("reservation_form_start", { experience: defaultExperience });
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, defaultExperience, onClose, setValue]);

  const switchExperience = (next: "kitchen" | "bar") => {
    setValue("experience", next);
    setValue(
      "seatingPreference",
      next === "bar" ? "Bar Counter" : "Main Dining Room"
    );
  };

  const onSubmit = async (values: ReservationInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || "Could not submit your request.");
        return;
      }
      trackEvent("reservation_submit", {
        experience: values.experience,
        party_size: values.partySize,
      });
      setSubmittedRef({
        referenceId: json.referenceId,
        emailWarning: json.emailWarning,
        snapshot: values,
      });
    } catch {
      setServerError(
        `Network error while submitting. Please call us at ${restaurantInfo.phoneFormatted}.`
      );
    }
  };

  const handleClose = () => {
    setSubmittedRef(null);
    setServerError(null);
    reset();
    onClose();
  };

  const buildMailtoHref = () => {
    const v = getValues();
    const area = v.experience === "bar" ? "Craft Bar & Lounge" : "Tandùr Kitchen";
    const subject = encodeURIComponent(
      `Reservation Request — ${area} (${v.date} ${v.time})`
    );
    const body = encodeURIComponent(
      `Hello tandùr Team,\n\nI would like to request a reservation:\n\n` +
        `Experience: ${area}\n` +
        `Seating: ${v.seatingPreference}\n` +
        `Date & Time: ${v.date} at ${v.time}\n` +
        `Party Size: ${v.partySize}\n` +
        `Name: ${v.name || "-"}\n` +
        `Phone: ${v.phone || "-"}\n` +
        `Email: ${v.email || "-"}\n` +
        `Requests: ${v.specialRequests || "None"}\n`
    );
    return `mailto:${restaurantInfo.email}?subject=${subject}&body=${body}`;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso-950/80 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-modal-title"
      >
        <div className="absolute inset-0" onClick={handleClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25 }}
          className={`relative max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl border z-10 p-6 sm:p-8 max-h-[92vh] overflow-y-auto ${isBar
              ? "bg-bar-espresso border-bar-brass/30 text-bar-parchment"
              : "bg-cream-50 border-cream-300 text-espresso-900"
            }`}
        >
          <button
            type="button"
            onClick={handleClose}
            className={`absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center transition-colors ${isBar
                ? "bg-white/10 hover:bg-white/20 text-bar-parchment"
                : "bg-cream-200 hover:bg-cream-300 text-espresso-900"
              }`}
            aria-label="Close reservation dialog"
          >
            <X className="w-4 h-4" />
          </button>

          {!submittedRef ? (
            <div>
              <div className="text-center mb-5 pr-8 sm:pr-0">
                <span
                  className={`text-[11px] uppercase tracking-widest font-semibold block mb-1 ${isBar ? "text-bar-brass" : "text-terracotta-600"
                    }`}
                >
                  Request a Table or Bar Seat
                </span>
                <h2
                  id="reservation-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-normal"
                >
                  {isBar ? "Reserve at Craft Bar & Lounge" : "Reserve Your Dining Table"}
                </h2>
                <p
                  className={`text-xs mt-1 ${isBar ? "text-bar-muted" : "text-espresso-600"
                    }`}
                >
                  Open Daily 12:00 PM – 10:00 PM • Staff confirms availability shortly
                </p>
              </div>

              {/* Kitchen vs Bar Experience Switcher */}
              <div
                className={`grid grid-cols-2 gap-1.5 p-1 rounded-full mb-5 border ${isBar
                    ? "bg-bar-obsidian border-bar-brass/25"
                    : "bg-cream-200/70 border-cream-300"
                  }`}
              >
                <button
                  type="button"
                  onClick={() => switchExperience("kitchen")}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-semibold transition-all ${!isBar
                      ? "bg-terracotta-600 text-white shadow-sm"
                      : "text-bar-muted hover:text-white"
                    }`}
                >
                  <UtensilsCrossed className="w-3.5 h-3.5" />
                  <span>Tandùr Kitchen</span>
                </button>
                <button
                  type="button"
                  onClick={() => switchExperience("bar")}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-semibold transition-all ${isBar
                      ? "bg-bar-brass text-bar-obsidian shadow-sm"
                      : "text-espresso-700 hover:text-espresso-900"
                    }`}
                >
                  <Wine className="w-3.5 h-3.5" />
                  <span>Craft Bar & Lounge</span>
                </button>
              </div>

              {serverError && (
                <div className="mb-4 p-3.5 rounded-xl bg-red-950/15 border border-red-500/40 text-xs flex items-start gap-2.5 text-red-700 dark:text-red-300">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <p className="font-medium">{serverError}</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-terracotta-600 text-white font-semibold hover:bg-terracotta-700 transition-colors"
                      >
                        <Mail className="w-3 h-3" /> Email {restaurantInfo.email}
                      </a>
                      <a
                        href={`tel:${restaurantInfo.phone}`}
                        className="inline-flex items-center gap-1 underline font-semibold"
                      >
                        <Phone className="w-3 h-3" /> Call {restaurantInfo.phoneFormatted}
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5" noValidate>
                {/* Honeypot */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  {...register("_gotcha")}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                      Date
                    </label>
                    <input
                      type="date"
                      min={today}
                      {...register("date")}
                      className={`w-full px-3 py-2.5 rounded-xl border text-xs ${isBar
                          ? "bg-bar-obsidian border-bar-brass/25 text-bar-parchment"
                          : "bg-white border-cream-300 text-espresso-900"
                        }`}
                    />
                    {errors.date && (
                      <p className="text-[11px] text-red-500 mt-1">{errors.date.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                      Preferred Time
                    </label>
                    <select
                      {...register("time")}
                      className={`w-full px-3 py-2.5 rounded-xl border text-xs ${isBar
                          ? "bg-bar-obsidian border-bar-brass/25 text-bar-parchment"
                          : "bg-white border-cream-300 text-espresso-900"
                        }`}
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot.value} value={slot.value}>
                          {slot.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                      Party Size
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={24}
                      {...register("partySize")}
                      className={`w-full px-3 py-2.5 rounded-xl border text-xs ${isBar
                          ? "bg-bar-obsidian border-bar-brass/25 text-bar-parchment"
                          : "bg-white border-cream-300 text-espresso-900"
                        }`}
                    />
                    {errors.partySize && (
                      <p className="text-[11px] text-red-500 mt-1">{errors.partySize.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                      Seating Preference
                    </label>
                    <select
                      {...register("seatingPreference")}
                      className={`w-full px-3 py-2.5 rounded-xl border text-xs ${isBar
                          ? "bg-bar-obsidian border-bar-brass/25 text-bar-parchment"
                          : "bg-white border-cream-300 text-espresso-900"
                        }`}
                    >
                      {!isBar ? (
                        <>
                          <option value="Main Dining Room">Main Dining Room</option>
                          <option value="Group Table">Reserved Group Table</option>
                          <option value="Cocktail Lounge">Cocktail Lounge</option>
                        </>
                      ) : (
                        <>
                          <option value="Bar Counter">Bar Counter</option>
                          <option value="Cocktail Lounge">Cocktail Lounge</option>
                        </>
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your Full Name"
                    {...register("name")}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs ${isBar
                        ? "bg-bar-obsidian border-bar-brass/25 text-bar-parchment"
                        : "bg-white border-cream-300 text-espresso-900"
                      }`}
                  />
                  {errors.name && (
                    <p className="text-[11px] text-red-500 mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="905-555-0199"
                      {...register("phone")}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs ${isBar
                          ? "bg-bar-obsidian border-bar-brass/25 text-bar-parchment"
                          : "bg-white border-cream-300 text-espresso-900"
                        }`}
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-red-500 mt-1">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      {...register("email")}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs ${isBar
                          ? "bg-bar-obsidian border-bar-brass/25 text-bar-parchment"
                          : "bg-white border-cream-300 text-espresso-900"
                        }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-500 mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                    Special Requests / Allergies
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Celebration notes, nut-free or gluten-free dietary preferences..."
                    {...register("specialRequests")}
                    className={`w-full px-3.5 py-2 rounded-xl border text-xs resize-none ${isBar
                        ? "bg-bar-obsidian border-bar-brass/25 text-bar-parchment"
                        : "bg-white border-cream-300 text-espresso-900"
                      }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 rounded-full text-xs uppercase tracking-luxury font-semibold transition-all disabled:opacity-60 ${isBar
                      ? "bg-bar-brass hover:bg-bar-amber text-bar-obsidian"
                      : "bg-terracotta-600 hover:bg-terracotta-700 text-white"
                    }`}
                >
                  {isSubmitting ? "Submitting Request..." : "Submit Reservation Request"}
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-5">
              <div className="w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <span
                className={`text-[11px] uppercase tracking-widest font-semibold block mb-1 ${isBar ? "text-bar-brass" : "text-terracotta-600"
                  }`}
              >
                Request Received • Pending Confirmation
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal mb-2">
                Thank You, {submittedRef.snapshot.name}
              </h3>
              <p
                className={`text-xs max-w-sm mx-auto mb-4 leading-relaxed ${isBar ? "text-bar-muted" : "text-espresso-600"
                  }`}
              >
                Your request for <strong>{submittedRef.snapshot.partySize} guests</strong> on{" "}
                <strong>{submittedRef.snapshot.date}</strong> at{" "}
                <strong>{submittedRef.snapshot.time}</strong> has been logged. Our host team will confirm your seating shortly.
              </p>

              <div
                className={`p-4 rounded-2xl border text-left text-xs space-y-1.5 mb-5 max-w-sm mx-auto ${isBar
                    ? "bg-bar-obsidian border-bar-brass/25 text-bar-parchment"
                    : "bg-cream-100 border-cream-300 text-espresso-800"
                  }`}
              >
                <p>
                  <strong>Reference ID:</strong> {submittedRef.referenceId}
                </p>
                <p>
                  <strong>Status:</strong> Pending Staff Confirmation
                </p>
                <p>
                  <strong>Area:</strong> {submittedRef.snapshot.seatingPreference}
                </p>
                <p>
                  <strong>Address:</strong> {restaurantInfo.address.formatted}
                </p>
              </div>

              {submittedRef.emailWarning && (
                <p className="text-[11px] text-amber-600 mb-4 max-w-sm mx-auto">
                  {submittedRef.emailWarning}
                </p>
              )}

              <button
                type="button"
                onClick={handleClose}
                className={`px-6 py-2.5 rounded-full text-xs uppercase tracking-luxury font-semibold ${isBar
                    ? "bg-bar-brass text-bar-obsidian"
                    : "bg-espresso-900 text-white"
                  }`}
              >
                Done
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
