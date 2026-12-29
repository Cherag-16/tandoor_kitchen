"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  Calendar,
  ChevronRight,
  ShoppingBag,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import { restaurantInfo } from "@/data/restaurantInfo";
import { useBooking } from "@/components/providers/BookingProvider";
import { trackEvent } from "@/lib/analytics";

interface NavbarProps {
  onOpenReservation?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenReservation }) => {
  const pathname = usePathname() || "/";
  const isBarRoute = pathname === "/" || pathname.startsWith("/bar");
  const { openReservation } = useBooking();
  const drawerId = useId();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isOpeningRef = useRef(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const finishClose = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    isOpeningRef.current = false;
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setMobileMenuOpen(false);
  }, []);

  const closeDrawer = useCallback(
    (immediate = false) => {
      const dialog = dialogRef.current;
      const scroller = scrollerRef.current;
      isOpeningRef.current = false;

      if (immediate || !dialog?.open || !scroller) {
        finishClose();
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finishClose();
        return;
      }

      dialog.style.setProperty("--drawer-backdrop", "0");
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });

      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      closeTimerRef.current = setTimeout(() => {
        finishClose();
      }, 420);
    },
    [finishClose]
  );

  const openDrawer = useCallback(async () => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller) return;
    if (dialog.open) {
      closeDrawer();
      return;
    }

    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    isOpeningRef.current = true;
    dialog.style.setProperty("--drawer-backdrop", "1");
    dialog.showModal();
    setMobileMenuOpen(true);

    const supportsScrollInitial =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("scroll-initial-target", "nearest");

    if (!supportsScrollInitial && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
      if (!dialog.open || !isOpeningRef.current) return;
    }

    scroller.scrollTo({ left: 0, behavior: "auto" });
    closeBtnRef.current?.focus({ preventScroll: true });
  }, [closeDrawer]);

  // Observe sheet visibility inside dialog so swipe-away & slide-out converge cleanly
  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const visibleThreshold = Math.min(0.05, 1 / Math.max(1, window.innerWidth));
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry || !dialog.open) return;

        if (entry.intersectionRatio >= 0.9) {
          isOpeningRef.current = false;
          setMobileMenuOpen(true);
          return;
        }

        if (!isOpeningRef.current && entry.intersectionRatio < visibleThreshold) {
          finishClose();
        }
      },
      { root: dialog, threshold: [visibleThreshold, 0.9, 1] }
    );

    observer.observe(sheet);

    const supportsAnimTimeline =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline: scroll()");

    const onScrollerScroll = () => {
      if (supportsAnimTimeline) return;
      const width = Math.max(1, sheet.offsetWidth);
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
      dialog.style.setProperty("--drawer-backdrop", ratio.toFixed(3));
    };

    scroller.addEventListener("scroll", onScrollerScroll, { passive: true });
    return () => {
      observer.disconnect();
      scroller.removeEventListener("scroll", onScrollerScroll);
    };
  }, [finishClose]);

  // Close native top-layer dialog on route transitions (native onClose syncs React state)
  useEffect(() => {
    isOpeningRef.current = false;
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
  }, [pathname]);

  // Close drawer automatically if user widens a minimized window to desktop size (>= lg)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) finishClose();
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [finishClose]);

  const handleReserve = () => {
    if (onOpenReservation) {
      onOpenReservation();
    } else {
      openReservation(isBarRoute ? "bar" : "kitchen");
    }
  };

  const navLinks = isBarRoute
    ? [
      { href: "/bar/menu", label: "Drinks" },
      { href: "/catering", label: "Catering" },
      { href: "/promotions", label: "Promotions" },
      { href: "/contact", label: "Contact" },
    ]
    : [
      { href: "/menu", label: "Menu" },
      { href: "/catering", label: "Catering" },
      { href: "/promotions", label: "Promotions" },
      { href: "/contact", label: "Contact" },
    ];

  const drawerLinks = isBarRoute
    ? [
      { href: "/bar/menu", label: "Drinks & Spirits Menu" },
      { href: "/catering", label: "Catering Services" },
      { href: "/promotions", label: "Promotions & Happy Hour" },
      { href: "/group-dining", label: "Group Dining" },
      { href: "/contact", label: "Contact & Hours" },
    ]
    : [
      { href: "/kitchen", label: "Kitchen Homepage" },
      { href: "/menu", label: "Kitchen Menu" },
      { href: "/catering", label: "Catering Services" },
      { href: "/promotions", label: "Promotions & Offers" },
      { href: "/", label: "Bar & Kitchen" },
      { href: "/bar/menu", label: "Bar Spirits & Cocktail Menu" },
      { href: "/group-dining", label: "Group Dining & Celebrations" },
      { href: "/contact", label: "Contact & Hours" },
    ];

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/kitchen") return pathname === "/kitchen";
    if (href.includes("#")) return false;
    return pathname === href;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${isBarRoute
            ? isScrolled
              ? "bg-bar-obsidian/95 backdrop-blur-xl border-bar-brass/25 py-1 shadow-xl"
              : "bg-bar-obsidian/90 backdrop-blur-md border-bar-brass/15 py-1.5"
            : isScrolled
              ? "bg-cream-50/95 backdrop-blur-xl border-cream-300 py-1 shadow-md"
              : "bg-cream-50/95 backdrop-blur-md border-cream-300/80 py-1.5"
          }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-5 xl:px-8 flex items-center justify-between gap-2 lg:gap-2.5 xl:gap-4">
          {/* Brand Mark */}
          <Link
            href={isBarRoute ? "/" : "/kitchen"}
            className="flex items-center gap-2 sm:gap-3 group shrink-0 min-w-0"
          >
            <div className="relative w-14 h-16 sm:w-16 sm:h-[72px] lg:w-[68px] lg:h-[76px] xl:w-[76px] xl:h-[84px] shrink-0">
              <Image
                src={
                  isBarRoute
                    ? "/assets/branding/tandur_logo_gold.png"
                    : "/assets/branding/tandur_logo_badge.png"
                }
                alt="tandùr Kitchen & Bar emblem"
                fill
                sizes="(min-width: 1280px) 76px, 68px"
                priority
                className="object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="min-w-0">
              <span
                className={`font-serif text-2xl sm:text-3xl xl:text-[36px] font-normal tracking-wide block leading-none ${isBarRoute ? "text-bar-parchment" : "text-espresso-900"
                  }`}
              >
                tandùr
              </span>
              <span
                className={`text-[10px] sm:text-xs uppercase tracking-widest font-semibold block mt-1 truncate ${isBarRoute ? "text-bar-brass" : "text-terracotta-600"
                  }`}
              >
                {isBarRoute ? "Bar & Kitchen" : "Kitchen & Bar"}
              </span>
            </div>
          </Link>

          {/* Distinctive Bar & Kitchen | Kitchen Environment Switcher */}
          <div
            className={`hidden md:flex items-center p-1 rounded-full border shrink-0 ${isBarRoute
                ? "bg-bar-espresso border-bar-brass/30"
                : "bg-cream-200/75 border-cream-300"
              }`}
            role="navigation"
            aria-label="Experience switcher"
          >
            <Link
              href="/"
              aria-current={isBarRoute ? "true" : undefined}
              className={`inline-flex items-center gap-1 xl:gap-1.5 px-2 xl:px-3.5 py-1 xl:py-1.5 rounded-full text-[10px] xl:text-[11px] uppercase tracking-wide xl:tracking-wider font-semibold transition-all whitespace-nowrap ${isBarRoute
                  ? "bg-bar-brass text-bar-obsidian shadow-sm"
                  : "text-espresso-700 hover:text-terracotta-700"
                }`}
            >
              <Wine className="w-3 h-3 shrink-0" />
              <span>Bar &amp; Kitchen</span>
            </Link>
            <Link
              href="/kitchen"
              aria-current={!isBarRoute ? "true" : undefined}
              className={`inline-flex items-center gap-1 xl:gap-1.5 px-2 xl:px-3.5 py-1 xl:py-1.5 rounded-full text-[10px] xl:text-[11px] uppercase tracking-wide xl:tracking-wider font-semibold transition-all whitespace-nowrap ${!isBarRoute
                  ? "bg-terracotta-600 text-white shadow-sm"
                  : "text-bar-muted hover:text-bar-parchment"
                }`}
            >
              <UtensilsCrossed className="w-3 h-3 shrink-0" />
              <span>Kitchen</span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:block" aria-label="Main navigation">
            <ul className="flex items-center gap-2.5 xl:gap-4">
              {navLinks.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`tandur-nav-link relative py-1 text-[11px] xl:text-xs uppercase tracking-[0.07em] xl:tracking-luxury font-semibold transition-colors whitespace-nowrap ${isBarRoute
                          ? active
                            ? "text-bar-amber"
                            : "text-bar-parchment/85 hover:text-bar-amber"
                          : active
                            ? "text-terracotta-600"
                            : "text-espresso-700 hover:text-terracotta-600"
                        }`}
                    >
                      <span>{link.label}</span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full ${isBarRoute ? "bg-bar-amber" : "bg-terracotta-600"
                            }`}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Actions + Mobile/Minimized Hamburger */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href={`tel:${restaurantInfo.phone}`}
              onClick={() => trackEvent("phone_click", { location: "navbar" })}
              className={`hidden 2xl:inline-flex items-center gap-1.5 text-xs font-medium transition-colors whitespace-nowrap ${isBarRoute
                  ? "text-bar-muted hover:text-bar-brass"
                  : "text-espresso-700 hover:text-terracotta-600"
                }`}
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>{restaurantInfo.phoneFormatted}</span>
            </a>

            <a
              href={restaurantInfo.orderOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 xl:px-3.5 py-1.5 sm:py-2 rounded-full border text-[11px] xl:text-xs uppercase tracking-wider font-semibold transition-all whitespace-nowrap ${isBarRoute
                  ? "border-bar-brass/45 bg-bar-espresso/90 hover:border-bar-amber hover:bg-bar-espresso text-bar-parchment"
                  : "border-terracotta-600/35 bg-cream-100 hover:border-terracotta-600 hover:bg-cream-200/80 text-espresso-900"
                }`}
            >
              <ShoppingBag
                className={`w-3.5 h-3.5 shrink-0 ${isBarRoute ? "text-bar-amber" : "text-terracotta-600"}`}
              />
              <span>Online Order</span>
            </a>

            <button
              type="button"
              onClick={handleReserve}
              className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 xl:px-4 py-1.5 sm:py-2 rounded-full text-[11px] xl:text-xs uppercase tracking-wider xl:tracking-luxury font-semibold transition-all shadow-sm whitespace-nowrap ${isBarRoute
                  ? "bg-bar-brass hover:bg-bar-amber text-bar-obsidian"
                  : "bg-terracotta-600 hover:bg-terracotta-700 text-white"
                }`}
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">Reserve</span>
              <span className="hidden sm:inline">{isBarRoute ? "Reserve Bar" : "Reserve"}</span>
            </button>

            <button
              ref={openBtnRef}
              type="button"
              onClick={openDrawer}
              className={`lg:hidden p-2 rounded-xl border transition-colors ${isBarRoute
                  ? "bg-bar-espresso border-bar-brass/30 text-bar-parchment hover:border-bar-amber"
                  : "bg-cream-100 border-cream-300 text-espresso-900 hover:border-terracotta-400"
                }`}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls={drawerId}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Top-Layer Swipeable Modal Drawer for Mobile & Minimized Windows (< 1024px) */}
      <dialog
        ref={dialogRef}
        id={drawerId}
        className="tandur-drawer lg:hidden"
        aria-label="Site navigation menu"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
            closeDrawer();
          }
        }}
        onCancel={(e) => {
          if (e.cancelable) {
            e.preventDefault();
            closeDrawer();
          }
        }}
        onClose={() => {
          isOpeningRef.current = false;
          setMobileMenuOpen(false);
        }}
      >
        <div ref={scrollerRef} className="tandur-drawer-scroller">
          <nav
            ref={sheetRef}
            aria-label="Mobile navigation"
            className={`tandur-drawer-sheet border-r shadow-2xl p-5 sm:p-6 ${isBarRoute
                ? "bg-bar-obsidian text-bar-parchment border-bar-brass/25"
                : "bg-cream-50 text-espresso-900 border-cream-300"
              }`}
          >
            {/* Sheet Header + Close Button */}
            <div
              className={`flex items-center justify-between pb-4 mb-5 border-b ${isBarRoute ? "border-bar-brass/20" : "border-cream-200"
                }`}
            >
              <Link
                href={isBarRoute ? "/" : "/kitchen"}
                onClick={() => finishClose()}
                className="flex items-center gap-3.5"
              >
                <div className="relative w-16 h-[72px] shrink-0">
                  <Image
                    src={
                      isBarRoute
                        ? "/assets/branding/tandur_logo_gold.png"
                        : "/assets/branding/tandur_logo_badge.png"
                    }
                    alt="tandùr emblem"
                    fill
                    sizes="72px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <span className="font-serif text-2xl sm:text-3xl block leading-none">tandùr</span>
                  <span
                    className={`text-[10px] uppercase tracking-widest font-semibold block mt-1 ${isBarRoute ? "text-bar-brass" : "text-terracotta-600"
                      }`}
                  >
                    {isBarRoute ? "Bar & Kitchen" : "Kitchen & Bar"}
                  </span>
                </div>
              </Link>

              <button
                ref={closeBtnRef}
                type="button"
                autoFocus
                onClick={() => closeDrawer()}
                aria-label="Close navigation menu"
                className={`p-2 rounded-xl border transition-colors ${isBarRoute
                    ? "bg-bar-espresso border-bar-brass/30 text-bar-parchment hover:border-bar-amber"
                    : "bg-cream-100 border-cream-300 text-espresso-900 hover:border-terracotta-400"
                  }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* Mobile Experience Switcher + Nav Links */}
            <div className="overflow-y-auto pr-1">
              <div
                className={`grid grid-cols-2 gap-2 p-1.5 rounded-2xl mb-5 border ${isBarRoute
                    ? "bg-bar-espresso border-bar-brass/25"
                    : "bg-cream-200/75 border-cream-300"
                  }`}
              >
                <Link
                  href="/"
                  onClick={() => finishClose()}
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-[11px] font-semibold uppercase tracking-wider ${isBarRoute
                      ? "bg-bar-brass text-bar-obsidian shadow-sm"
                      : "text-espresso-700 hover:text-terracotta-700"
                    }`}
                >
                  <Wine className="w-3.5 h-3.5 shrink-0" />
                  <span>Bar &amp; Kitchen</span>
                </Link>
                <Link
                  href="/kitchen"
                  onClick={() => finishClose()}
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-[11px] font-semibold uppercase tracking-wider ${!isBarRoute
                      ? "bg-terracotta-600 text-white shadow-sm"
                      : "text-bar-muted hover:text-bar-parchment"
                    }`}
                >
                  <UtensilsCrossed className="w-3.5 h-3.5 shrink-0" />
                  <span>Kitchen</span>
                </Link>
              </div>

              <ul className="space-y-1">
                {drawerLinks.map((item) => {
                  const active = isLinkActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => finishClose()}
                        className={`tandur-nav-link flex items-center justify-between py-3 px-2.5 rounded-xl border-b text-lg font-serif transition-colors ${isBarRoute
                            ? active
                              ? "border-bar-amber/40 bg-bar-espresso/90 text-bar-amber font-medium"
                              : "border-bar-brass/15 text-bar-parchment hover:text-bar-brass"
                            : active
                              ? "border-terracotta-400/40 bg-terracotta-50 text-terracotta-700 font-medium"
                              : "border-cream-200 text-espresso-900 hover:text-terracotta-600"
                          }`}
                      >
                        <span className="flex items-center gap-2.5">
                          {active && (
                            <span
                              aria-hidden="true"
                              className={`w-1.5 h-1.5 rounded-full ${isBarRoute ? "bg-bar-amber" : "bg-terracotta-600"
                                }`}
                            />
                          )}
                          <span>{item.label}</span>
                        </span>
                        <ChevronRight className="w-4 h-4 opacity-70 shrink-0" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Bottom Actions */}
            <div className="space-y-2.5 pt-5 mt-4 border-t border-cream-300/30">
              <button
                type="button"
                onClick={() => {
                  finishClose();
                  handleReserve();
                }}
                className={`w-full py-3 rounded-full text-xs uppercase tracking-luxury font-semibold flex items-center justify-center gap-2 ${isBarRoute
                    ? "bg-bar-brass text-bar-obsidian"
                    : "bg-terracotta-600 text-white"
                  }`}
              >
                <Calendar className="w-4 h-4" />
                <span>{isBarRoute ? "Reserve a Bar Seat" : "Reserve a Table"}</span>
              </button>

              <a
                href={restaurantInfo.orderOnlineUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => finishClose()}
                className={`w-full py-2.5 rounded-full text-xs uppercase tracking-luxury font-semibold flex items-center justify-center gap-2 border ${isBarRoute
                    ? "border-bar-brass/45 bg-bar-espresso text-bar-parchment hover:border-bar-amber"
                    : "border-terracotta-600/35 bg-cream-100 text-espresso-900 hover:border-terracotta-600"
                  }`}
              >
                <ShoppingBag
                  className={`w-4 h-4 ${isBarRoute ? "text-bar-amber" : "text-terracotta-600"}`}
                />
                <span>Online Order</span>
              </a>

              <a
                href={`tel:${restaurantInfo.phone}`}
                onClick={() => trackEvent("phone_click", { location: "mobile_menu" })}
                className={`w-full py-2.5 rounded-full text-xs uppercase tracking-luxury font-semibold flex items-center justify-center gap-2 border ${isBarRoute
                    ? "border-bar-brass/30 text-bar-parchment"
                    : "border-cream-300 bg-cream-100 text-espresso-900"
                  }`}
              >
                <Phone className="w-4 h-4" />
                <span>Call {restaurantInfo.phoneFormatted}</span>
              </a>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
};
