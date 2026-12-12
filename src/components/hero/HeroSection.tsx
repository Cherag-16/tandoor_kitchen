"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Flame,
  MapPin,
  Sparkles,
  Star,
} from "lucide-react";
import { MagneticButton } from "@/components/common/MagneticButton";
import { restaurantInfo } from "@/data/restaurantInfo";
import { imageBlurData } from "@/data/imageBlurData";
import { useBooking } from "@/components/providers/BookingProvider";

const AmbientCanvas3D = dynamic(
  () => import("./AmbientCanvas3D").then((m) => m.AmbientCanvas3D),
  { ssr: false }
);

interface HeroSectionProps {
  onOpenReservation?: () => void;
}

const HERO_SLIDES = [
  {
    src: "/assets/dishes/appetizers/PMJ06192.webp",
    alt: "Tandoor-charred Paneer Tikka skewers at tandùr Kitchen & Bar",
    eyebrow: "Charcoal Signature",
    title: "Tandoor Paneer Tikka",
    caption: "Spiced curd marinade • Blistered over live 900°F embers",
  },
  {
    src: "/assets/gallery/dining-curries-spread.webp",
    alt: "Butter Chicken, Paneer Lababdar, and aromatic rice spread at tandùr Kitchen & Bar",
    eyebrow: "Heritage Mains",
    title: "Copper-Pot Curries & Feast",
    caption: "Slow-simmered sauces crafted daily with whole spices",
  },
  {
    src: "/assets/dishes/kulchas/PMJ05717.webp",
    alt: "Amritsari Stuffed Kulcha plated with Pindi chole and chutneys",
    eyebrow: "900°F Clay Oven",
    title: "Amritsari Stuffed Kulcha",
    caption: "Flaky layered dough served hot with Pindi chole",
  },
  {
    src: "/assets/gallery/veg-biryani-handi.webp",
    alt: "Saffron Dum Biryani in hammered copper handi with raita and salan",
    eyebrow: "Royal Handi",
    title: "Slow-Dum Biryani",
    caption: "Sealed saffron basmati layered with caramelized onions & mint",
  },
  {
    src: "/assets/bar/royal-smoke-old-fashioned.webp",
    alt: "Royal Smoke Old Fashioned cocktail prepared at tandùr Craft Bar",
    eyebrow: "Craft Bar & Lounge",
    title: "Botanical Cocktails & Spirits",
    caption: "Smoked bourbon infusions, masala sours & evening pours",
  },
] as const;

const ROTATE_INTERVAL_MS = 2000;

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenReservation }) => {
  const { openReservation } = useBooking();
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [hasMounted, setHasMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);

    const rafId = window.requestAnimationFrame(() => setHasMounted(true));
    return () => {
      mq.removeEventListener("change", update);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Advance dynamically through all 5 hero dishes every 2 seconds across all devices
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPrevious(current);
      setCurrent((current + 1) % HERO_SLIDES.length);
    }, ROTATE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [current]);

  const goToSlide = (nextIdx: number) => {
    const wrapped = (nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length;
    if (wrapped !== current) {
      setPrevious(current);
      setCurrent(wrapped);
    }
    setStatusMessage(
      `Slide ${wrapped + 1} of ${HERO_SLIDES.length}: ${HERO_SLIDES[wrapped].title}`
    );
  };

  const handleReserve = () => {
    if (onOpenReservation) onOpenReservation();
    else openReservation("kitchen");
  };

  const activeSlide = HERO_SLIDES[current];

  return (
    <section className="relative flex items-center justify-center pt-24 sm:pt-28 pb-8 sm:pb-10 lg:pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-cream-100 rattan-pattern">
      <AmbientCanvas3D />

      <div className="absolute top-16 left-4 sm:left-10 w-20 sm:w-28 h-20 sm:h-28 pointer-events-none opacity-20 z-0">
        <Image
          src="/assets/branding/leaf1.png"
          alt=""
          fill
          sizes="112px"
          className="object-contain"
        />
      </div>
      <div className="absolute bottom-6 right-4 sm:right-10 w-24 sm:w-32 h-24 sm:h-32 pointer-events-none opacity-20 z-0 rotate-45">
        <Image
          src="/assets/branding/leaf2.png"
          alt=""
          fill
          sizes="128px"
          className="object-contain"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cream-50 border border-terracotta-400/30 text-terracotta-700 text-[11px] font-semibold uppercase tracking-widestPlus mb-3 sm:mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-terracotta-500" />
            <span>Oakville, Ontario • Live Clay-Oven &amp; Craft Bar</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] text-espresso-900 font-normal leading-[1.06] mb-3.5 sm:mb-4">
            Flavours Rooted in{" "}
            <span className="italic text-terracotta-600 font-serif">Heritage.</span>
          </h1>

          <p className="text-espresso-600 text-sm sm:text-base xl:text-lg font-light leading-relaxed max-w-xl mx-auto lg:mx-0 mb-5 sm:mb-6">
            Hand-stretched Amritsari kulchas blistered in our 900°F live charcoal tandoor, slow-simmered heritage curries, and botanical mixology in Oakville.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-5 sm:mb-6">
            <Link href="/menu">
              <MagneticButton variant="terracotta" size="lg">
                <BookOpen className="w-4 h-4 mr-1.5" />
                Explore Menu
              </MagneticButton>
            </Link>

            <MagneticButton variant="outline" size="lg" onClick={handleReserve}>
              <Calendar className="w-4 h-4 mr-1.5" />
              Reserve a Table
            </MagneticButton>
          </div>

          <div className="pt-4 border-t border-cream-300/80 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-espresso-600 font-light">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-terracotta-500 shrink-0" />
              <span>
                {restaurantInfo.address.street} {restaurantInfo.address.suite},{" "}
                {restaurantInfo.address.city}, {restaurantInfo.address.province}
              </span>
            </div>

            <div className="flex items-center gap-1.5 font-medium text-espresso-700">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span>
                {restaurantInfo.rating.score}/5 ({restaurantInfo.rating.reviewCount}{" "}
                {restaurantInfo.rating.source})
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          <div className="relative w-full max-w-[320px] sm:max-w-[365px] xl:max-w-[395px] mx-auto">
            {/* Enlarged Emblem Seal above Hero Arch */}
            <div className="absolute -top-4 -right-2 sm:-top-5 sm:-right-4 z-30 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-cream-50/95 backdrop-blur-md p-2 border-2 border-terracotta-500/40 ring-4 ring-cream-50/75 shadow-2xl flex items-center justify-center">
              <div className="w-14 h-16 sm:w-16 sm:h-20 relative">
                <Image
                  src="/assets/branding/tandur_logo_badge.png"
                  alt="tandùr emblem"
                  fill
                  priority
                  sizes="96px"
                  className="object-contain"
                />
              </div>
            </div>

            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured dishes and Craft Bar showcase"
              className="relative z-10 w-full aspect-[5/6] rounded-t-full rounded-b-3xl overflow-hidden border-4 border-terracotta-500/25 shadow-2xl bg-espresso-950 group"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === current;
                const isPrevious = idx === previous && idx !== current;
                const shouldZoom =
                  !reducedMotion &&
                  ((isActive && (hasMounted || idx > 0)) || isPrevious);

                // Keep outgoing slide solid underneath incoming slide so crossfades never dip in brightness
                const layerOpacity = isActive || isPrevious ? 1 : 0;
                const layerZIndex = isActive ? 20 : isPrevious ? 10 : 0;

                return (
                  <div
                    key={slide.src}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${idx + 1} of ${HERO_SLIDES.length}: ${slide.title}`}
                    aria-hidden={!isActive}
                    className={`hero-dissolve absolute inset-0 ${isActive ? "" : "pointer-events-none"}`}
                    style={{
                      opacity: layerOpacity,
                      zIndex: layerZIndex,
                      transitionProperty: "opacity",
                      transitionDuration: "750ms",
                      transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <div
                      className={`relative w-full h-full transition-transform ease-out ${shouldZoom ? "scale-[1.045]" : "scale-100"}`}
                      style={{ transitionDuration: reducedMotion ? "0ms" : `${ROTATE_INTERVAL_MS}ms` }}
                    >
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        priority={idx === 0}
                        fetchPriority={idx === 0 ? "high" : "auto"}
                        loading="eager"
                        sizes="(max-width: 1024px) 100vw, 448px"
                        placeholder={imageBlurData[slide.src] ? "blur" : "empty"}
                        blurDataURL={imageBlurData[slide.src]}
                        className="object-cover"
                      />
                    </div>
                  </div>
                );
              })}

              <div className="absolute inset-0 z-30 bg-gradient-to-t from-espresso-950/90 via-espresso-950/20 to-black/10 pointer-events-none" />

              {/* Previous / Next slide controls */}
              <button
                type="button"
                onClick={() => goToSlide(current - 1)}
                aria-label="Previous featured dish"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-40 w-9 h-9 rounded-full bg-espresso-950/60 hover:bg-espresso-950/85 text-white flex items-center justify-center border border-white/25 opacity-75 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity touch-manipulation"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => goToSlide(current + 1)}
                aria-label="Next featured dish"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-40 w-9 h-9 rounded-full bg-espresso-950/60 hover:bg-espresso-950/85 text-white flex items-center justify-center border border-white/25 opacity-75 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity touch-manipulation"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <div className="absolute bottom-7 sm:bottom-8 left-4 right-4 z-40 text-center text-white">
                <div className="relative min-h-[76px] flex flex-col justify-end overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={activeSlide.src}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="text-[10px] uppercase tracking-luxury text-spice-300 font-semibold block mb-1">
                        {activeSlide.eyebrow}
                      </span>
                      <h2 className="font-serif text-2xl text-white font-normal mb-1">
                        {activeSlide.title}
                      </h2>
                      <p className="text-xs text-cream-200 font-light italic">
                        {activeSlide.caption}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Slide Markers + 2-second dynamic progress indicator */}
                <div className="flex items-center justify-center gap-2 mt-3">
                  <nav
                    aria-label="Choose featured dish photo"
                    className="flex items-center justify-center gap-1"
                  >
                    {HERO_SLIDES.map((s, idx) => {
                      const selected = idx === current;
                      return (
                        <button
                          key={s.src}
                          type="button"
                          onClick={() => goToSlide(idx)}
                          aria-label={`View slide ${idx + 1}: ${s.title}`}
                          aria-current={selected ? "true" : undefined}
                          className="p-1.5 cursor-pointer touch-manipulation"
                        >
                          <span
                            className={`relative block h-1.5 rounded-full overflow-hidden transition-all duration-300 ${selected
                              ? "w-8 bg-white/30"
                              : "w-2 bg-white/45 hover:bg-white/75"
                              }`}
                          >
                            {selected && (
                              <motion.span
                                key={`progress-${current}`}
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: ROTATE_INTERVAL_MS / 1000, ease: "linear" }}
                                className="block w-full h-full bg-spice-300 origin-left rounded-full"
                              />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </nav>
                  <span className="text-[10px] font-semibold tracking-wider text-cream-200/85 tabular-nums pl-1">
                    {`${String(current + 1).padStart(2, "0")} / ${String(HERO_SLIDES.length).padStart(2, "0")}`}
                  </span>
                </div>
              </div>

              <p className="sr-only" role="status" aria-live="polite">
                {statusMessage}
              </p>
            </div>

            {/* Elevated Floating Kulcha Signature Card (cleanly docked without overlapping slide caption) */}
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-30 -mt-5 sm:-mt-6 ml-2 sm:-ml-5 mr-auto w-[calc(100%-1rem)] max-w-[285px] sm:max-w-[310px]"
            >
              <Link
                href="/menu"
                className="group relative flex items-center gap-3 p-3 pr-3.5 rounded-2xl bg-espresso-950/95 text-cream-50 backdrop-blur-xl border border-spice-400/50 ring-1 ring-white/15 shadow-[0_18px_40px_-10px_rgba(32,16,9,0.52)] hover:border-spice-300 transition-all duration-300"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-5 right-10 h-[2px] rounded-full bg-gradient-to-r from-spice-300 via-terracotta-500 to-transparent"
                />

                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-espresso-900 shrink-0 border border-spice-400/55 shadow-md">
                  <Image
                    src="/assets/dishes/kulchas/PMJ05717.webp"
                    alt="Amritsari Stuffed Kulcha served with Pindi chole"
                    fill
                    sizes="64px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-terracotta-600/30 border border-terracotta-400/45 text-[9px] uppercase tracking-luxury text-spice-300 font-bold mb-0.5">
                    <Flame className="w-2.5 h-2.5 text-spice-300" aria-hidden="true" />
                    <span>Tandoor Specialty</span>
                  </span>
                  <p className="font-serif text-sm sm:text-base font-medium text-cream-50 leading-tight flex items-center gap-1 group-hover:text-spice-300 transition-colors">
                    <span>Amritsari Stuffed Kulcha</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-spice-300 shrink-0 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </p>
                  <p className="text-[11px] text-cream-200/85 font-light mt-0.5 leading-snug">
                    Served with Chole, Chutney &amp; Onions
                  </p>
                </div>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
