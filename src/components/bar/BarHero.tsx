"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ShoppingBag, Sparkles, Volume2, VolumeX } from "lucide-react";
import { imageBlurData } from "@/data/imageBlurData";
import { restaurantInfo } from "@/data/restaurantInfo";

export const BarHero: React.FC = () => {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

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
      className="relative w-full overflow-hidden bg-bar-obsidian text-bar-parchment pt-28 sm:pt-32 pb-10 lg:pb-12 flex items-center"
      aria-label="Tandùr Bar & Kitchen Entrance"
    >
      {/* Ambient lighting radial base */}
      <div className="absolute inset-0 bar-edison-radial pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Foreground Editorial Typography */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-bar text-bar-amber text-[11px] uppercase tracking-widestPlus font-semibold"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Tandùr Bar &amp; Kitchen</span>
              </motion.div>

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

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-bar-parchment leading-[1.08] tracking-tight"
            >
              WHERE EVERY EVENING{" "}
              <span className="text-bar-amber italic font-light">FINDS ITS GLOW.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg text-bar-muted font-light leading-relaxed max-w-md"
            >
              Discover the atmosphere, craftsmanship and moments that make Tandùr special.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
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

              <a
                href={restaurantInfo.orderOnlineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass-bar hover:border-bar-amber text-bar-parchment text-xs uppercase tracking-luxury font-semibold transition-all"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-bar-amber" />
                <span>Online Order</span>
                <ArrowRight className="w-3.5 h-3.5 text-bar-amber" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="pt-6 border-t border-bar-brass/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-bar-muted"
            >
              <span>
                {restaurantInfo.address.street} {restaurantInfo.address.suite},{" "}
                {restaurantInfo.address.city}
              </span>
              <span className="text-bar-brass">•</span>
              <span>Open Daily 12:00 PM – 10:00 PM</span>
            </motion.div>
          </div>

          {/* Right High-Resolution Full-Frame Bar 3 Portrait (Native 2:3 Aspect, Zero Zoom, Zero Crop) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[420px] aspect-[2/3] rounded-3xl overflow-hidden border border-bar-brass/30 bg-bar-obsidian shadow-[0_28px_75px_-18px_rgba(0,0,0,0.9)]">
              <Image
                src="/assets/bar/tandur-bar-interior.webp"
                alt="Tandùr Bar & Kitchen interior showing warm slatted wood ceiling Edison lights, glowing tandùr chef emblem, and gold-lit counter"
                fill
                priority
                quality={95}
                sizes="(max-width: 1024px) 92vw, 440px"
                placeholder={imageBlurData["/assets/bar/tandur-bar-interior.webp"] ? "blur" : "empty"}
                blurDataURL={imageBlurData["/assets/bar/tandur-bar-interior.webp"]}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
