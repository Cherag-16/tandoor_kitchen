"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

// Non-blocking first-visit cinematic curtain reveal (~1.15s total).
// Never delays SSR or LCP image paint, skips /admin, and respects reduced-motion and session replay rules.
export const CinematicIntro: React.FC = () => {
  const pathname = usePathname() || "/";
  const isBarContext = pathname === "/" || pathname.startsWith("/bar");
  const isAdminRoute = pathname.startsWith("/admin");

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isAdminRoute) return;
    try {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const seen = sessionStorage.getItem("tandur_intro_seen");
      if (reduced || seen) return;

      sessionStorage.setItem("tandur_intro_seen", "1");
      const raf = requestAnimationFrame(() => setVisible(true));
      const timer = setTimeout(() => setVisible(false), 850);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(timer);
      };
    } catch {
      // ignore storage restrictions
    }
  }, [isAdminRoute]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className={`fixed inset-0 z-[70] pointer-events-none flex items-center justify-center overflow-hidden ${
            isBarContext
              ? "bg-bar-obsidian text-bar-parchment"
              : "bg-espresso-950 text-cream-100"
          }`}
          aria-hidden="true"
        >
          {/* Ambient radial glow */}
          <motion.div
            initial={{ opacity: 0.15, scale: 0.8 }}
            animate={{ opacity: 0.55, scale: 1.05 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="absolute w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full blur-3xl pointer-events-none"
            style={{
              background: isBarContext
                ? "radial-gradient(circle, rgba(217,154,67,0.28) 0%, rgba(16,12,9,0) 70%)"
                : "radial-gradient(circle, rgba(158,75,47,0.34) 0%, rgba(28,15,10,0) 70%)",
            }}
          />

          {/* Subtle brass arch hairline */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className={`relative px-10 py-12 sm:px-14 sm:py-14 rounded-t-full rounded-b-3xl border ${
              isBarContext
                ? "border-bar-brass/30 bg-bar-espresso/30"
                : "border-spice-400/25 bg-espresso-900/35"
            } backdrop-blur-sm flex flex-col items-center text-center`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.86, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-24 h-28 sm:w-28 sm:h-32 mb-4"
            >
              <Image
                src={
                  isBarContext
                    ? "/assets/branding/tandur_logo_gold.png"
                    : "/assets/branding/tandur_logo_badge.png"
                }
                alt=""
                fill
                sizes="112px"
                priority
                className="object-contain brightness-110"
              />
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`w-36 h-[1px] bg-gradient-to-r from-transparent ${
                isBarContext ? "via-bar-amber" : "via-spice-400"
              } to-transparent mb-3.5 origin-center`}
            />

            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.16 }}
              className="font-serif text-3xl sm:text-4xl tracking-wide leading-none"
            >
              tandùr
            </motion.span>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              transition={{ duration: 0.3, delay: 0.24 }}
              className={`text-[10px] sm:text-[11px] uppercase tracking-widestPlus mt-2 font-semibold ${
                isBarContext ? "text-bar-amber" : "text-spice-300"
              }`}
            >
              {isBarContext ? "Bar & Kitchen • Oakville" : "Kitchen & Bar • Oakville"}
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
