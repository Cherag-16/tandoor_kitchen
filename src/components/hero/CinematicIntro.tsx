"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// Non-blocking first-visit cinematic curtain reveal (~0.95s)
// Never delays SSR or LCP image paint and skips when reduced-motion or repeat-visited
export const CinematicIntro: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const seen = sessionStorage.getItem("tandur_intro_seen");
      if (reduced || seen) return;

      sessionStorage.setItem("tandur_intro_seen", "1");
      const raf = requestAnimationFrame(() => setVisible(true));
      const timer = setTimeout(() => setVisible(false), 950);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(timer);
      };
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[70] pointer-events-none flex items-center justify-center bg-espresso-950 text-cream-100"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center text-center px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative w-20 h-24 mb-4"
            >
              <Image
                src="/assets/branding/tandur_logo_badge.png"
                alt=""
                fill
                sizes="80px"
                className="object-contain brightness-110"
              />
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-32 h-[1px] bg-gradient-to-r from-transparent via-spice-400 to-transparent mb-3 origin-center"
            />

            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.2 }}
              className="font-serif text-2xl tracking-wide text-cream-100"
            >
              tandùr
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="text-[10px] uppercase tracking-widestPlus text-spice-300 mt-1"
            >
              Flavours Rooted in Heritage
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
