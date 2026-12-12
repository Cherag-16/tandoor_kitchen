"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, CheckCircle2, AlertCircle, Phone, Mail } from "lucide-react";
import { privateDiningSchema, PrivateDiningInput } from "@/lib/validations/bookings";
import { restaurantInfo } from "@/data/restaurantInfo";
import { trackEvent } from "@/lib/analytics";

interface PrivateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSpace?: "private-booths" | "cocktail-lounge" | "full-buyout";
}

export const PrivateEventModal: React.FC<PrivateEventModalProps> = ({
  isOpen,
  onClose,
  defaultSpace = "private-booths",
}) => {
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    referenceId: string;
    emailWarning?: string;
    name: string;
    date: string;
    guests: number;
  } | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PrivateDiningInput>({
    resolver: zodResolver(privateDiningSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      eventDate: today,
      eventTime: "18:30",
      guestCount: 12,
      preferredSpace: defaultSpace,
      eventType: "Anniversary or Birthday",
      menuPreference: "",
      additionalNotes: "",
      _gotcha: "",
    },
  });

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const onSubmit = async (values: PrivateDiningInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/private-events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || "Unable to submit event inquiry.");
        return;
      }
      trackEvent("private_dining_submit", {
        space: values.preferredSpace,
        guest_count: values.guestCount,
      });
      setResult({
        referenceId: json.referenceId,
        emailWarning: json.emailWarning,
        name: values.name,
        date: values.eventDate,
        guests: values.guestCount,
      });
    } catch {
      setServerError(`Network error. Call ${restaurantInfo.phoneFormatted}.`);
    }
  };

  const handleClose = () => {
    setResult(null);
    setServerError(null);
    reset();
    onClose();
  };

  const buildMailtoHref = () => {
    const v = getValues();
    const subject = encodeURIComponent(
      `Private Event Request — ${v.preferredSpace} (${v.eventDate})`
    );
    const body = encodeURIComponent(
      `Hello tandùr Team,\n\nName: ${v.name || "-"}\nPhone: ${v.phone || "-"}\nEmail: ${v.email || "-"}\nSpace: ${v.preferredSpace}\nGuests: ${v.guestCount}\nDate & Time: ${v.eventDate} at ${v.eventTime}\nNotes: ${v.additionalNotes || "None"}\n`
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
        aria-labelledby="private-event-modal-title"
      >
        <div className="absolute inset-0" onClick={handleClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          className="relative max-w-xl w-full bg-cream-50 rounded-3xl shadow-2xl border border-cream-300 z-10 p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-espresso-900"
        >
          <button
            type="button"
            onClick={handleClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-cream-200 hover:bg-cream-300 text-espresso-900 flex items-center justify-center"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>

          {!result ? (
            <div>
              <div className="text-center mb-5 pr-8 sm:pr-0">
                <span className="text-[11px] uppercase tracking-widest text-terracotta-600 font-semibold block mb-1">
                  Group Dining &amp; Celebrations
                </span>
                <h2 id="private-event-modal-title" className="font-serif text-2xl sm:text-3xl font-normal">
                  Group Dining Inquiry
                </h2>
                <p className="text-xs text-espresso-600 mt-1">
                  Reserved Group Tables, Cocktail Lounge Groups &amp; Full Restaurant Buyouts in Oakville
                </p>
              </div>

              {serverError && (
                <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <p>{serverError}</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-terracotta-600 text-white font-semibold"
                      >
                        <Mail className="w-3 h-3" /> Email {restaurantInfo.email}
                      </a>
                      <a href={`tel:${restaurantInfo.phone}`} className="underline inline-flex items-center gap-1 font-semibold">
                        <Phone className="w-3 h-3" /> {restaurantInfo.phoneFormatted}
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5" noValidate>
                <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register("_gotcha")} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                      Preferred Space
                    </label>
                    <select
                      {...register("preferredSpace")}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs"
                    >
                      <option value="private-booths">Reserved Group Tables (6–14 Guests)</option>
                      <option value="cocktail-lounge">Cocktail Lounge Groups (15–35 Guests)</option>
                      <option value="full-buyout">Full Buyout (Up to 80+ Guests)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                      Event Type
                    </label>
                    <select
                      {...register("eventType")}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs"
                    >
                      <option value="Anniversary or Birthday">Anniversary or Birthday</option>
                      <option value="Corporate Dinner">Corporate Dinner / Luncheon</option>
                      <option value="Wedding / Sangeet Reception">Wedding / Sangeet Reception</option>
                      <option value="Cocktail Reception">Cocktail Reception</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                      Date
                    </label>
                    <input
                      type="date"
                      min={today}
                      {...register("eventDate")}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                      Time
                    </label>
                    <input
                      type="time"
                      {...register("eventTime")}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                      Guests
                    </label>
                    <input
                      type="number"
                      min={4}
                      max={200}
                      {...register("guestCount")}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                      Contact Name
                    </label>
                    <input
                      type="text"
                      placeholder="Full Name"
                      {...register("name")}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs"
                    />
                    {errors.name && <p className="text-[11px] text-red-600 mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="905-555-0199"
                      {...register("phone")}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs"
                    />
                    {errors.phone && <p className="text-[11px] text-red-600 mt-1">{errors.phone.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      {...register("email")}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs"
                    />
                    {errors.email && <p className="text-[11px] text-red-600 mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                      Company (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="Organization"
                      {...register("company")}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-cream-300 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold mb-1">
                    Menu & Dietary Preferences
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Vegetarian options, cocktail pairings, or dietary notes..."
                    {...register("additionalNotes")}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-cream-300 text-xs resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs uppercase tracking-luxury font-semibold disabled:opacity-60"
                >
                  {isSubmitting ? "Submitting Inquiry..." : "Submit Group Dining Request"}
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-6 space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <span className="text-[11px] uppercase tracking-widest text-terracotta-600 font-semibold block">
                Enquiry Logged • Pending Coordinator Review
              </span>
              <h3 className="font-serif text-3xl font-normal">Thank You, {result.name}</h3>
              <p className="text-xs text-espresso-600 max-w-sm mx-auto leading-relaxed">
                Reference <strong>{result.referenceId}</strong> for {result.guests} guests on {result.date} has been saved. Our team will contact you to confirm availability.
              </p>
              {result.emailWarning && (
                <p className="text-[11px] text-amber-700 max-w-sm mx-auto">{result.emailWarning}</p>
              )}
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-2.5 rounded-full bg-espresso-900 text-white text-xs uppercase tracking-luxury font-semibold"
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
