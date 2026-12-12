declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type TandurAnalyticsEvent =
  | "menu_view"
  | "menu_item_click"
  | "bar_menu_view"
  | "reservation_form_start"
  | "reservation_submit"
  | "catering_submit"
  | "private_dining_submit"
  | "promotion_click"
  | "phone_click"
  | "directions_click";

// Privacy-safe analytics helper: never send PII (names, emails, phones, addresses)
export function trackEvent(
  name: TandurAnalyticsEvent,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", name, params ?? {});
    }
  } catch {
    // Ignore analytics transport errors silently
  }
}

