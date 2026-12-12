"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Users,
  AlertCircle,
  Phone,
  Mail,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { restaurantInfo } from "@/data/restaurantInfo";
import { imageBlurData } from "@/data/imageBlurData";
import {
  privateDiningSchema,
  PrivateDiningInput,
} from "@/lib/validations/bookings";
import { trackEvent } from "@/lib/analytics";

export const PrivateDiningPlanner: React.FC = () => {
  const [selectedSpaceId, setSelectedSpaceId] = useState<
    "private-booths" | "cocktail-lounge" | "full-buyout"
  >("private-booths");
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    referenceId: string;
    emailWarning?: string;
    storageMode?: string;
    name: string;
    date: string;
    space: string;
  } | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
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
      guestCount: 10,
      preferredSpace: "private-booths",
      eventType: "Anniversary or Birthday",
      menuPreference: "Family-Style Tandoor & Heritage Mains",
      additionalNotes: "",
      _gotcha: "",
    },
  });

  const activeSpace =
    restaurantInfo.privateSpaces.find((s) => s.id === selectedSpaceId) ||
    restaurantInfo.privateSpaces[0];

  const chooseSpace = (
    id: "private-booths" | "cocktail-lounge" | "full-buyout",
    suggestedGuests: number
  ) => {
    setSelectedSpaceId(id);
    setValue("preferredSpace", id);
    setValue("guestCount", suggestedGuests);
  };

  const onSubmit = async (values: PrivateDiningInput) => {
    setServerError(null);
    const chosenSpace =
      restaurantInfo.privateSpaces.find((s) => s.id === values.preferredSpace)?.name ||
      activeSpace.name;
    try {
      const res = await fetch("/api/private-events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || "Unable to submit request.");
        return;
      }
      trackEvent("private_dining_submit", {
        space: values.preferredSpace,
        guest_count: values.guestCount,
      });
      setSubmittedResult({
        referenceId: json.referenceId,
        emailWarning: json.emailWarning,
        storageMode: json.storageMode,
        name: values.name,
        date: values.eventDate,
        space: chosenSpace,
      });
    } catch {
      setServerError(`Network error. Call ${restaurantInfo.phoneFormatted}.`);
    }
  };

  const buildMailtoHref = () => {
    const v = getValues();
    const spaceName =
      restaurantInfo.privateSpaces.find((s) => s.id === v.preferredSpace)?.name ||
      v.preferredSpace;
    const subject = encodeURIComponent(
      `Group Dining Request — ${spaceName} (${v.eventDate})`
    );
    const body = encodeURIComponent(
      `Hello tandùr Kitchen & Bar Team,\n\nI would like to inquire about Group Dining & Celebrations:\n\n` +
      `Name: ${v.name || "-"}\n` +
      `Phone: ${v.phone || "-"}\n` +
      `Email: ${v.email || "-"}\n` +
      `Preferred Space: ${spaceName}\n` +
      `Event Type: ${v.eventType}\n` +
      `Date & Time: ${v.eventDate} at ${v.eventTime}\n` +
      `Guest Count: ${v.guestCount}\n` +
      `Menu Preference: ${v.menuPreference || "-"}\n` +
      `Additional Notes: ${v.additionalNotes || "None"}\n`
    );
    return `mailto:${restaurantInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Interactive Space Explorer */}
      <section>
        <div className="mb-6">
          <span className="text-[11px] uppercase tracking-widestPlus text-terracotta-600 font-semibold block mb-1">
            Step 1 • Seating &amp; Buyout Explorer
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-espresso-900 font-normal">
            Explore Group Dining &amp; Celebration Seating
          </h2>
          <p className="text-xs sm:text-sm text-espresso-600 font-light mt-1">
            tandùr Kitchen &amp; Bar features an open dining room and Craft Bar lounge (no enclosed private rooms). Reserve connected group tables, lounge seating, or a full buyout.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {restaurantInfo.privateSpaces.map((sp) => {
            const active = sp.id === selectedSpaceId;
            return (
              <button
                type="button"
                key={sp.id}
                onClick={() => chooseSpace(sp.id, sp.minGuests)}
                className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-luxury font-semibold transition-all ${active
                  ? "bg-terracotta-600 text-white shadow-sm"
                  : "bg-cream-50 text-espresso-700 border border-cream-300 hover:border-terracotta-400"
                  }`}
              >
                {sp.name} ({sp.capacityLabel})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-cream-50 rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-luxury">
          <div className="lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden bg-cream-200">
            <Image
              src={activeSpace.image}
              alt={`${activeSpace.name} hospitality at tandùr Kitchen & Bar`}
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              placeholder={imageBlurData[activeSpace.image] ? "blur" : "empty"}
              blurDataURL={imageBlurData[activeSpace.image]}
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-luxury text-terracotta-600 font-bold">
                <Users className="w-4 h-4" /> {activeSpace.capacityLabel}
              </span>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-cream-200 text-espresso-700 font-medium">
                Request-to-Book
              </span>
            </div>

            <h3 className="font-serif text-3xl text-espresso-900 font-normal">
              {activeSpace.name}
            </h3>
            <p className="text-sm text-espresso-600 font-light leading-relaxed">
              {activeSpace.description}
            </p>

            <div className="space-y-2 pt-1">
              {activeSpace.features.map((feat) => (
                <div key={feat} className="flex items-start gap-2 text-xs text-espresso-800">
                  <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {activeSpace.suitableFor.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-cream-100 border border-cream-300 text-espresso-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Formats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            title: "Family-Style Clay-Oven Feast",
            desc: "Shared platters of tandoori skewers, handi curries, Amritsari kulchas, and dum biryanis paced for warm table conversation.",
          },
          {
            title: "Cocktail & Canapé Lounge",
            desc: "Passed starters alongside saffron-cardamom cocktails, zero-proof botanical mocktails, wines, and bar bites.",
          },
          {
            title: "Custom Group Menu Consultation",
            desc: "Work with our culinary team to accommodate vegetarian, vegan, gluten-free, and nut-free dietary preferences across courses.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="p-6 rounded-3xl bg-cream-50 border border-cream-300 shadow-sm space-y-2"
          >
            <Sparkles className="w-5 h-5 text-terracotta-600" />
            <h3 className="font-serif text-xl text-espresso-900 font-normal">{card.title}</h3>
            <p className="text-xs text-espresso-600 font-light leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </section>

      {/* Step 2: Embedded Request-to-Book Event Planner */}
      <section className="max-w-3xl mx-auto rounded-3xl bg-cream-50 border border-cream-300 p-6 sm:p-10 shadow-luxury">
        {submittedResult ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <span className="text-[11px] uppercase tracking-widestPlus text-terracotta-600 font-semibold block">
              {submittedResult.storageMode === "email-only"
                ? "Request Emailed to Restaurant • Pending Confirmation"
                : "Request Received • Pending Staff Confirmation"}
            </span>
            <h3 className="font-serif text-3xl text-espresso-900 font-normal">
              Thank You, {submittedResult.name}
            </h3>
            <p className="text-sm text-espresso-700 font-light max-w-md mx-auto leading-relaxed">
              Reference <strong>{submittedResult.referenceId}</strong> for{" "}
              <strong>{submittedResult.space}</strong> on{" "}
              <strong>{submittedResult.date}</strong> has been sent to{" "}
              <strong>{restaurantInfo.email}</strong>. Our coordinator will confirm availability and menu options with you shortly.
            </p>
            {submittedResult.emailWarning && (
              <p className="text-xs text-amber-700 max-w-md mx-auto">{submittedResult.emailWarning}</p>
            )}
            <button
              type="button"
              onClick={() => {
                setSubmittedResult(null);
                reset();
              }}
              className="px-6 py-2.5 rounded-full bg-espresso-900 text-white text-xs uppercase tracking-luxury font-semibold"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register("_gotcha")} />

            <div className="text-center mb-4">
              <span className="text-[11px] uppercase tracking-widestPlus text-terracotta-600 font-semibold block mb-1">
                Step 2 • Group Booking Enquiry
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-espresso-900 font-normal">
                Inquire About Group Dining
              </h2>
              <p className="text-xs text-espresso-600 font-light mt-1">
                All group dining &amp; buyout inquiries are sent directly to {restaurantInfo.email} and confirmed by our Oakville hospitality team.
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
                  Preferred Space *
                </label>
                <select
                  {...register("preferredSpace", {
                    onChange: (e) =>
                      setSelectedSpaceId(
                        e.target.value as "private-booths" | "cocktail-lounge" | "full-buyout"
                      ),
                  })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm"
                >
                  <option value="private-booths">Reserved Dining Room Tables (6–14 Guests)</option>
                  <option value="cocktail-lounge">Cocktail Lounge Groups (15–35 Guests)</option>
                  <option value="full-buyout">Full Restaurant Buyout (Up to 80+ Guests)</option>
                </select>
                {errors.preferredSpace && (
                  <p className="text-[11px] text-red-600 mt-1">{errors.preferredSpace.message}</p>
                )}
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                  Event Type *
                </label>
                <select
                  {...register("eventType")}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm"
                >
                  <option value="Anniversary or Birthday">Anniversary or Birthday</option>
                  <option value="Corporate Dinner">Corporate Dinner / Luncheon</option>
                  <option value="Wedding / Sangeet Reception">Wedding / Sangeet Reception</option>
                  <option value="Cocktail Reception">Cocktail Reception</option>
                </select>
                {errors.eventType && (
                  <p className="text-[11px] text-red-600 mt-1">{errors.eventType.message}</p>
                )}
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
                {errors.eventDate && (
                  <p className="text-[11px] text-red-600 mt-1">{errors.eventDate.message}</p>
                )}
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                  Preferred Time *
                </label>
                <input
                  type="time"
                  {...register("eventTime")}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm"
                />
                {errors.eventTime && (
                  <p className="text-[11px] text-red-600 mt-1">{errors.eventTime.message}</p>
                )}
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                  Guest Count (4–200) *
                </label>
                <input
                  type="number"
                  min={4}
                  max={200}
                  {...register("guestCount")}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm"
                />
                {errors.guestCount && (
                  <p className="text-[11px] text-red-600 mt-1">{errors.guestCount.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                  Your Name *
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
                  Menu Preference
                </label>
                <select
                  {...register("menuPreference")}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm"
                >
                  <option value="Family-Style Tandoor & Heritage Mains">
                    Family-Style Tandoor &amp; Heritage Mains
                  </option>
                  <option value="Multi-Course Plated Dining">
                    Multi-Course Plated Dining
                  </option>
                  <option value="Passed Canapés & Craft Bar Package">
                    Passed Canapés &amp; Craft Bar Package
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-espresso-800 mb-1">
                Additional Requirements
              </label>
              <textarea
                rows={3}
                placeholder="Dietary needs, bar pairings, or special celebration notes..."
                {...register("additionalNotes")}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-cream-300 text-sm resize-none"
              />
              {errors.additionalNotes && (
                <p className="text-[11px] text-red-600 mt-1">{errors.additionalNotes.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs uppercase tracking-luxury font-semibold shadow-luxury transition-colors disabled:opacity-60"
            >
              {isSubmitting ? "Submitting Request..." : "Submit Group Dining Request"}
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

            <div className="text-center pt-1">
              <Link
                href="/catering"
                className="inline-flex items-center gap-1 text-xs text-terracotta-700 font-semibold hover:underline"
              >
                <span>Need off-site delivery or live tandoor station? Visit Catering</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </form>
        )}
      </section>
    </div>
  );
};
