"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Film, Pause, Play, Volume2, VolumeX, Wine } from "lucide-react";
import { imageBlurData } from "@/data/imageBlurData";

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export const BarVideoSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (!reducedMotion && !userPaused) {
            video.play().catch(() => {
              // Browsers may block programmatic playback on low-power mode; poster stays clean.
            });
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [reducedMotion, userPaused]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
    }
  };

  return (
    <section
      id="bar-cinema"
      aria-label="Bar Cocktail Reel"
      className="relative py-10 sm:py-14 bg-bar-obsidian text-bar-parchment border-t border-bar-brass/20 overflow-hidden"
    >
      {/* Subtle amber ambient backlight */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(217,154,67,0.32) 0%, rgba(16,12,9,0) 72%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7 sm:mb-9">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widestPlus text-bar-amber font-semibold mb-3">
              <Film className="w-3.5 h-3.5" />
              <span>Inside the Bar • Motion Reel</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-bar-parchment font-normal leading-tight">
              POURED WITH{" "}
              <span className="text-bar-amber italic font-light">SMOKE &amp; PRECISION.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-xs sm:text-sm text-bar-muted font-light max-w-xs leading-relaxed">
              Watch our signature Royal Citrus Whiskey Sour torched and finished to order at the bar mat. More bar films coming soon.
            </p>
            <Link
              href="/bar/menu"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-bar-brass/40 hover:border-bar-amber bg-bar-espresso text-bar-parchment text-xs uppercase tracking-luxury font-semibold transition-all shrink-0 self-start sm:self-center"
            >
              <Wine className="w-3.5 h-3.5 text-bar-amber" />
              <span>Bar Menu</span>
              <ArrowRight className="w-3.5 h-3.5 text-bar-amber" />
            </Link>
          </div>
        </div>

        {/* Horizontal 16:9 Cinema Frame */}
        <div
          ref={containerRef}
          className="relative max-w-5xl mx-auto aspect-video rounded-3xl overflow-hidden border border-bar-brass/35 bg-bar-obsidian shadow-[0_28px_80px_-20px_rgba(0,0,0,0.95)] group"
        >
          {/* Optimized Poster Placeholder (prevents CLS & shows instant preview before video frames start) */}
          <Image
            src="/assets/bar/bar-video-poster.webp"
            alt="Overhead view of Royal Citrus Whiskey Sour preparation at Tandùr Bar & Kitchen"
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            placeholder={imageBlurData["/assets/bar/bar-video-poster.webp"] ? "blur" : "empty"}
            blurDataURL={imageBlurData["/assets/bar/bar-video-poster.webp"]}
            className="object-cover"
          />

          <video
            ref={videoRef}
            src="/assets/videos/bar-feature.mp4"
            poster="/assets/bar/bar-video-poster.webp"
            playsInline
            muted={isMuted}
            loop
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            className="relative z-10 w-full h-full object-cover"
            aria-label="Royal Citrus Whiskey Sour cocktail preparation reel at Tandùr Bar & Kitchen"
          />

          {/* Subtle bottom gradient for accessible control contrast */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bar-obsidian/85 via-bar-obsidian/30 to-transparent z-20"
            aria-hidden="true"
          />

          {/* Bottom Bar Controls */}
          <div className="absolute inset-x-0 bottom-0 z-30 p-3 sm:p-5 flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-bar text-[11px] uppercase tracking-widest text-bar-parchment font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-bar-amber" aria-hidden="true" />
              <span>Royal Citrus Whiskey Sour</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={isPlaying ? "Pause bar video" : "Play bar video"}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-bar hover:border-bar-amber text-bar-parchment text-[11px] uppercase tracking-wider font-semibold transition-all"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-bar-amber" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-bar-amber" />
                    <span className="hidden sm:inline">Play</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute bar video sound" : "Mute bar video sound"}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-bar hover:border-bar-amber text-bar-parchment text-[11px] uppercase tracking-wider font-semibold transition-all"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-bar-brass" />
                    <span className="hidden sm:inline">Sound Off</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-bar-amber" />
                    <span className="hidden sm:inline">Sound On</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
