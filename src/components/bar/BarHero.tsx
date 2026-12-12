"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles, Volume2, VolumeX, Wine } from "lucide-react";
import { imageBlurData } from "@/data/imageBlurData";
import { restaurantInfo } from "@/data/restaurantInfo";

export const BarHero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  const toggleAmbientSound = () => {
    if (soundEnabled) {
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          audioCtxRef.current.currentTime + 0.3
        );
      }
      setSoundEnabled(false);
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, ctx.currentTime);
        master.connect(ctx.destination);

        // Warm acoustic evening chord harmonics muted by default
        [73.42, 110.0, 164.81].forEach((freq) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          osc.type = "sine";
          osc.frequency.value = freq;
          filter.type = "lowpass";
          filter.frequency.value = 300;
          osc.connect(filter);
          filter.connect(master);
          osc.start();
        });

        audioCtxRef.current = ctx;
        gainNodeRef.current = master;
      }

      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      gainNodeRef.current?.gain.exponentialRampToValueAtTime(
        0.035,
        audioCtxRef.current.currentTime + 0.6
      );
      setSoundEnabled(true);
    } catch {
      setSoundEnabled(false);
    }
  };

  useEffect(() => {
    return () => {
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[620px] lg:min-h-[82svh] w-full overflow-hidden bg-bar-obsidian text-bar-parchment pt-24 pb-10 lg:pb-12 flex items-center"
      aria-label="Tandùr Craft Bar & Lounge Entrance"
    >
      {/* Ambient lighting radial base */}
      <div className="absolute inset-0 bar-edison-radial pointer-events-none" aria-hidden="true" />

      {/* Mobile full-bleed / Desktop architectural canvas layout so the full bar (Edison ceiling + neon arch + shelves + gold-strip counter + seating) stays visible */}
      <div className="absolute inset-0 lg:left-[34%] pointer-events-none overflow-hidden">
        <motion.div
          style={prefersReducedMotion ? undefined : { scale: imageScale, y: imageY }}
          className="relative w-full h-full origin-center"
        >
          <Image
            src="/assets/bar/tandur-bar-interior.webp"
            alt="Actual interior of Tandùr Craft Bar & Lounge featuring dark timber ceiling, warm hanging Edison bulbs, backlit bottle shelves, glowing tandùr chef emblem, and gold-lit counter"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 66vw"
            placeholder={imageBlurData["/assets/bar/tandur-bar-interior.webp"] ? "blur" : "empty"}
            blurDataURL={imageBlurData["/assets/bar/tandur-bar-interior.webp"]}
            className="object-cover object-center lg:object-top opacity-70 lg:opacity-95 bar-hero-slow-zoom"
          />
        </motion.div>

        {/* Seamless obsidian vignettes fading image edges smoothly into #100C09 */}
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-56 bg-gradient-to-r from-bar-obsidian via-bar-obsidian/80 to-transparent"
          aria-hidden="true"
        />
        <div
          className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bar-obsidian/85 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bar-obsidian/85 via-bar-obsidian/30 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-bar-obsidian via-bar-obsidian/70 to-transparent"
          aria-hidden="true"
        />
        <div
          className="lg:hidden absolute inset-0 bg-gradient-to-t from-bar-obsidian via-bar-obsidian/75 to-bar-obsidian/55"
          aria-hidden="true"
        />
      </div>

      {/* Sound toggle (muted by default) — flows cleanly above content on narrow phones */}
      <div className="hidden sm:block sm:absolute sm:top-24 sm:right-8 z-20">
        <button
          type="button"
          onClick={toggleAmbientSound}
          aria-pressed={soundEnabled}
          aria-label="Toggle bar ambience audio"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-bar text-xs uppercase tracking-wider text-bar-parchment hover:border-bar-amber transition-colors"
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-bar-amber" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-bar-muted" />
          )}
          <span className="text-[11px]">{soundEnabled ? "Sound On" : "Bar Ambience"}</span>
        </button>
      </div>

      {/* Foreground Editorial Typography */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-2 sm:pt-8 lg:pt-0"
      >
        <div className="max-w-xl">
          <div className="sm:hidden mb-4">
            <button
              type="button"
              onClick={toggleAmbientSound}
              aria-pressed={soundEnabled}
              aria-label="Toggle bar ambience audio"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-bar text-xs uppercase tracking-wider text-bar-parchment hover:border-bar-amber transition-colors"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-bar-amber" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-bar-muted" />
              )}
              <span className="text-[11px]">{soundEnabled ? "Sound On" : "Bar Ambience"}</span>
            </button>
          </div>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-bar text-bar-amber text-[11px] uppercase tracking-widestPlus font-semibold mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Scene 01 • Tandùr Craft Bar &amp; Lounge</span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-bar-parchment leading-[1.08] tracking-tight mb-5"
          >
            WHERE EVERY EVENING{" "}
            <span className="text-bar-amber italic font-light">FINDS ITS GLOW.</span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-bar-muted font-light leading-relaxed mb-8 max-w-md"
          >
            Discover the atmosphere, craftsmanship and moments that make Tandùr special.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#inside-the-bar"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-bar-amber hover:bg-bar-brass text-bar-obsidian text-xs uppercase tracking-luxury font-semibold transition-all shadow-lg"
            >
              <span>Explore the Bar</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>

            <Link
              href="/bar/menu"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass-bar hover:border-bar-amber text-bar-parchment text-xs uppercase tracking-luxury font-semibold transition-all"
            >
              <Wine className="w-3.5 h-3.5 text-bar-amber" />
              <span>Discover Drinks</span>
              <ArrowRight className="w-3.5 h-3.5 text-bar-amber" />
            </Link>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-10 pt-6 border-t border-bar-brass/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-bar-muted"
          >
            <span>{restaurantInfo.address.street} {restaurantInfo.address.suite}, {restaurantInfo.address.city}</span>
            <span className="text-bar-brass">•</span>
            <span>Open Daily 12:00 PM – 10:00 PM</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Subtle Scroll Indicator */}
      <div className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1.5 text-[10px] uppercase tracking-widestPlus text-bar-muted/80 pointer-events-none">
        <span>Scroll Inside</span>
        <span className="w-[1px] h-6 bg-gradient-to-b from-bar-amber to-transparent" />
      </div>
    </section>
  );
};

