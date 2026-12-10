"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Mail, Phone, RefreshCw } from "lucide-react";
import { restaurantInfo } from "@/data/restaurantInfo";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Tandur route error boundary:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-cream-100 text-espresso-900 flex items-center justify-center px-4 sm:px-6 py-12 rattan-pattern">
      <div className="max-w-xl w-full rounded-t-[8rem] rounded-b-3xl bg-cream-50 border border-terracotta-400/30 shadow-luxury px-6 py-12 sm:p-12 text-center relative overflow-hidden">
        <div
          className="absolute inset-3 sm:inset-4 rounded-t-[7.2rem] rounded-b-2xl border border-spice-400/25 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col items-center">
          <div className="relative w-12 h-14 mb-4">
            <Image
              src="/assets/branding/tandur_logo_badge.png"
              alt="tandùr emblem"
              fill
              sizes="48px"
              className="object-contain"
            />
          </div>

          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-terracotta-50 border border-terracotta-300 text-terracotta-700 text-[11px] uppercase tracking-widestPlus font-semibold mb-4">
            <AlertCircle className="w-3.5 h-3.5" />
            Temporary Service Interruption
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl text-espresso-900 font-normal leading-tight mb-3">
            Something Simmered{" "}
            <span className="italic text-terracotta-600">Off Course.</span>
          </h1>

          <p className="text-sm text-espresso-600 font-light leading-relaxed max-w-md mb-6">
            We could not finish loading this view cleanly. Try refreshing once, or contact our Oakville hospitality desk directly if you are trying to make a reservation.
          </p>

          {error.digest && (
            <p className="text-[11px] font-mono text-espresso-500 bg-cream-200/70 px-3 py-1 rounded-full mb-6">
              Ref: {error.digest}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 mb-7">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs uppercase tracking-luxury font-semibold transition-colors shadow-sm"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Try Again</span>
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cream-100 hover:bg-cream-200 border border-cream-300 text-espresso-900 text-xs uppercase tracking-luxury font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-terracotta-600" />
              <span>Return Home</span>
            </Link>
          </div>

          <div className="pt-5 border-t border-cream-300 w-full flex flex-wrap items-center justify-center gap-4 text-xs text-espresso-700">
            <a
              href={`tel:${restaurantInfo.phone}`}
              className="inline-flex items-center gap-1.5 hover:text-terracotta-700 font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-terracotta-600" />
              <span>{restaurantInfo.phoneFormatted}</span>
            </a>
            <a
              href={`mailto:${restaurantInfo.email}`}
              className="inline-flex items-center gap-1.5 hover:text-terracotta-700 font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-terracotta-600" />
              <span>{restaurantInfo.email}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

