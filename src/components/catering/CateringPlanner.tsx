"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Flame,
  AlertCircle,
  Phone,
  Mail,
  UtensilsCrossed,
} from "lucide-react";
import { restaurantInfo } from "@/data/restaurantInfo";
import { imageBlurData } from "@/data/imageBlurData";
import {
  cateringInquirySchema,
  CateringInquiryInput,
} from "@/lib/validations/bookings";
import { trackEvent } from "@/lib/analytics";

export const CateringPlanner: React.FC = () => {
  const [selectedService, setSelectedService] =
    useState<CateringInquiryInput["serviceType"]>("chafing-setup");
  const [guestDisplay, setGuestDisplay] = useState<number>(40);
  const [dietary, setDietary] = useState<string[]>(["Vegetarian Options"]);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    referenceId: string;
    emailWarning?: string;
    storageMode?: string;
    name: string;
    guests: number;
    date: string;
  } | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CateringInquiryInput>({
    resolver: zodResolver(cateringInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      eventDate: today,
      eventTime: "18:00",
      eventType: "Family Celebration / Reception",
      guestCount: 40,
      serviceType: "chafing-setup",
      venueAddress: "",
      dietaryPreferences: ["Vegetarian Options"],
      selectedDishes: [],
      additionalNotes: "",
      _gotcha: "",
    },
  });

  const toggleDietary = (opt: string) => {
    const next = dietary.includes(opt)
      ? dietary.filter((d) => d !== opt)
      : [...dietary, opt];
    setDietary(next);
    setValue("dietaryPreferences", next);
  };

  const dietaryOptions = [
    "Vegetarian Options",
    "Vegan Options",
    "Gluten-Free Options",
    "Nut-Free Preparation",
    "Halal Meats",
  ];

  const onSubmit = async (values: CateringInquiryInput) => {
    setServerError(null);
    const payload = {
      ...values,
      serviceType: selectedService,
      selectedDishes: [],
      dietaryPreferences: dietary,
    };

    try {
      const res = await fetch("/api/catering", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || "Unable to submit catering enquiry.");
        return;
      }
      trackEvent("catering_submit", {
        service_type: selectedService,
        guest_count: values.guestCount,
      });
      setSubmittedResult({
        referenceId: json.referenceId,
        emailWarning: json.emailWarning,
        storageMode: json.storageMode,
        name: values.name,
        guests: values.guestCount,
        date: values.eventDate,
      });
    } catch {
      setServerError(`Network error while sending enquiry. Call ${restaurantInfo.phoneFormatted}.`);
    }
  };

  const buildMailtoHref = () => {
    const v = getValues();
    const svc =
      restaurantInfo.cateringServices.find((s) => s.id === selectedService)?.name ||
      selectedService;
    const subject = encodeURIComponent(
      `Catering Enquiry — ${v.eventType || "Event"} (${v.eventDate})`
    );
    const body = encodeURIComponent(
      `Hello tandùr Kitchen & Bar Team,\n\nI would like to request a catering quote:\n\n` +
        `Name: ${v.name || "-"}\n` +
        `Phone: ${v.phone || "-"}\n` +
        `Email: ${v.email || "-"}\n` +
        `Event Type: ${v.eventType}\n` +
        `Service Style: ${svc}\n` +
        `Date & Time: ${v.eventDate} at ${v.eventTime}\n` +
        `Guest Count: ${v.guestCount}\n` +
        `Venue / Location: ${v.venueAddress || "-"}\n` +
        `Dietary Preferences: ${dietary.join(", ") || "Standard"}\n` +
        `Notes: ${v.additionalNotes || "None"}\n`
    );
    return `mailto:${restaurantInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Visual Event Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-cream-50 rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-luxury">
        <div className="lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden bg-cream-200">
          <Image
            src="/assets/gallery/01_copy.webp"
            alt="Tandùr catering banquet spread with copper-pot biryani, kebabs and kulchas"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 560px"
            placeholder={imageBlurData["/assets/gallery/01_copy.webp"] ? "blur" : "empty"}
            blurDataURL={imageBlurData["/assets/gallery/01_copy.webp"]}
            className="object-cover"
          />
        </div>
        <div className="lg:col-span-6 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-800 text-[11px] uppercase tracking-luxury font-semibold">
            <Flame className="w-3.5 h-3.5 text-terracotta-600" />
            Oakville &amp; Greater Toronto Area
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-espresso-900 font-normal">
            Bespoke Indian Catering Rooted in Live Charcoal Craft
          </h2>
          <p className="text-sm text-espresso-600 font-light leading-relaxed">
            Every catering quote is tailored around your exact guest count, venue setup, and service style. Choose your format below and send your event details directly to{" "}
            <strong className="font-medium text-espresso-900">{restaurantInfo.email}</strong>.
          </p>
        </div>
      </div>

      {/* Step 1: Verified Service Capabilities */}
      <section>
        <div className="mb-6">
          <span className="text-[11px] uppercase tracking-widestPlus text-terracotta-600 font-semibold block mb-1">
            Step 1 • Select Service Style
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-espresso-900 font-normal">
            Choose Your Catering Format
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {restaurantInfo.cateringServices.map((svc) => {
            const active = selectedService === svc.id;
            return (
              <button
                type="button"
                key={svc.id}
                onClick={() => {
                  setSelectedService(svc.id);
                  setValue("serviceType", svc.id);
                }}
                className={`text-left p-5 rounded-3xl border transition-all flex flex-col justify-between ${
                  active
                    ? "bg-cream-50 border-terracotta-500 ring-2 ring-terracotta-500/70 shadow-xl"
                    : "bg-cream-50/80 border-cream-300 hover:border-terracotta-300"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-serif text-xl text-espresso-900 font-medium">
                      {svc.name}
                    </h3>
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        active ? "border-terracotta-600" : "border-cream-400"
                      }`}
                    >
                      {active && <span className="w-2 h-2 rounded-full bg-terracotta-600" />}
                    </span>
                  </div>
                  <p className="text-xs text-espresso-600 font-light leading-relaxed mb-4">
                    {svc.summary}
                  </p>
                  <div className="space-y-1.5 text-[11px] text-espresso-700">
                    {svc.highlights.map((h) => (
                      <div key={h} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-500 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-4 pt-3 border-t border-cream-200 text-[11px] italic text-espresso-500">
                  Ideal for: {svc.recommendedFor}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Step 2: Event Details & Submission */}
      <section className="max-w-3xl mx-auto rounded-3xl bg-cream-50 border border-cream-300 p-6 sm:p-10 shadow-luxury">
        {submittedResult ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <span className="text-[11px] uppercase tracking-widestPlus text-terracotta-600 font-semibold block">
              {submittedResult.storageMode === "email-only"
                ? "Enquiry Emailed to Restaurant • Pending Quote"
                : "Enquiry Logged • Pending Custom Quote"}
            </span>
            <h3 className="font-serif text-3xl text-espresso-900 font-normal">
              Thank You, {submittedResult.name}
            </h3>
            <p className="text-sm text-espresso-700 font-light max-w-md mx-auto leading-relaxed">
              Your catering enquiry (<strong>{submittedResult.referenceId}</strong>) for{" "}
              <strong>{submittedResult.guests} guests</strong> on{" "}
              <strong>{submittedResult.date}</strong> has been sent to{" "}
              <strong>{restaurantInfo.email}</strong>. Our coordinator will reply with a customized proposal.
            </p>
            {submittedResult.emailWarning && (
              <p className="text-xs text-amber-700 max-w-md mx-auto">
                {submittedResult.emailWarning}
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                setSubmittedResult(null);
                reset();
              }}
              className="px-6 py-2.5 rounded-full bg-espresso-900 text-white text-xs uppercase tracking-luxury font-semibold"
            >
              Submit Another Enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register("_gotcha")} />

            <div className="text-center mb-4">
              <span className="text-[11px] uppercase tracking-widestPlus text-terracotta-600 font-semibold block mb-1">
                Step 2 • Event Details &amp; Request Quote
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-espresso-900 font-normal">
                Tell Us About Your Event
              </h2>
              <p className="text-xs text-espresso-600 font-light mt-1">
                Custom pricing is confirmed after reviewing your event format, guest count, and venue logistics. Our hospitality coordinator will confirm availability shortly.
              </p>
            </div>

            {serverError && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <p>{serverError}</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-terracotta-600 text-white font-semibold hover:bg-terracotta-700 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" /> Email Details to {restaurantInfo.email}
                    </a>
                    <a
                      href={`tel:${restaurantInfo.phone}`}
                      className="underline inline-flex items-center gap-1 font-semibold text-red-800"
                    >
                      <Phone className="w-3 h-3" /> {restaurantInfo.phoneFormatted}
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  placeholder="Full Name"
                  {...register("name")}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm"
                />
                {errors.name && <p className="text-[11px] text-red-600 mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  placeholder="905-555-0199"
                  {...register("phone")}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm"
                />
                {errors.phone && <p className="text-[11px] text-red-600 mt-1">{errors.phone.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  {...register("email")}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm"
                />
                {errors.email && <p className="text-[11px] text-red-600 mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                  Event Type *
                </label>
                <select
                  {...register("eventType")}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm"
                >
                  <option value="Family Celebration / Reception">Family Celebration / Reception</option>
                  <option value="Corporate Lunch / Conference">Corporate Lunch / Conference</option>
                  <option value="Wedding / Sangeet / Engagement">Wedding / Sangeet / Engagement</option>
                  <option value="Festival / Community Gathering">Festival / Community Gathering</option>
                </select>
                {errors.eventType && <p className="text-[11px] text-red-600 mt-1">{errors.eventType.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                  Event Date *
                </label>
                <input
                  type="date"
                  min={today}
                  {...register("eventDate")}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm"
                />
                {errors.eventDate && <p className="text-[11px] text-red-600 mt-1">{errors.eventDate.message}</p>}
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                  Event Time *
                </label>
                <input
                  type="time"
                  {...register("eventTime")}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm"
                />
                {errors.eventTime && <p className="text-[11px] text-red-600 mt-1">{errors.eventTime.message}</p>}
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                  Guest Count ({guestDisplay}+) *
                </label>
                <input
                  type="number"
                  min={10}
                  max={1000}
                  {...register("guestCount", {
                    onChange: (e) => setGuestDisplay(Number(e.target.value) || 10),
                  })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm"
                />
                {errors.guestCount && <p className="text-[11px] text-red-600 mt-1">{errors.guestCount.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                Event Venue / Delivery Address (City &amp; Street) *
              </label>
              <input
                type="text"
                placeholder="e.g. Oakville, Mississauga, Burlington address or venue name"
                {...register("venueAddress")}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm"
              />
              {errors.venueAddress && <p className="text-[11px] text-red-600 mt-1">{errors.venueAddress.message}</p>}
            </div>

            <div>
              <span className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-2">
                Dietary Preferences
              </span>
              <div className="flex flex-wrap gap-2">
                {dietaryOptions.map((opt) => {
                  const active = dietary.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleDietary(opt)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        active
                          ? "bg-terracotta-600 text-white"
                          : "bg-cream-100 border border-cream-300 text-espresso-700"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                Dishes, Spice &amp; Setup Notes
              </label>
              <textarea
                rows={3}
                placeholder="Mention preferred starters/mains, spice levels, setup access, or beverage requests..."
                {...register("additionalNotes")}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm resize-none"
              />
              {errors.additionalNotes && <p className="text-[11px] text-red-600 mt-1">{errors.additionalNotes.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs uppercase tracking-luxury font-semibold shadow-luxury transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>
                {isSubmitting ? "Submitting Catering Enquiry..." : "Request Custom Catering Quote"}
              </span>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-5 pt-2 text-xs text-espresso-600">
              <a href={`tel:${restaurantInfo.phone}`} className="inline-flex items-center gap-1.5 hover:text-terracotta-700">
                <Phone className="w-3.5 h-3.5 text-terracotta-600" />
                {restaurantInfo.phoneFormatted}
              </a>
              <a href={`mailto:${restaurantInfo.email}`} className="inline-flex items-center gap-1.5 hover:text-terracotta-700">
                <Mail className="w-3.5 h-3.5 text-terracotta-600" />
                {restaurantInfo.email}
              </a>
            </div>
          </form>
        )}
      </section>
    </div>
  );
};
