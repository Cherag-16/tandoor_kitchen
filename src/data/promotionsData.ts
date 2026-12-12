export interface PromoScheduleConfig {
  startDate?: string;
  endDate?: string;
  days?: string[];
  startTime?: string;
  endTime?: string;
}

export interface PromotionItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  badge?: string;
  domain: "kitchen" | "bar" | "both";
  offerPrice?: string;
  scheduleText?: string;
  scheduleConfig?: PromoScheduleConfig;
  image: string;
  ctaLabel?: string;
  ctaHref?: string;
  terms?: string;
  active: boolean;
  featured?: boolean;
  displayOrder: number;
  updatedAt?: string;
}

export const PROMO_BADGE_OPTIONS: Array<{ label: string; value: string }> = [
  { label: "Limited Feature", value: "Limited Feature" },
  { label: "Happy Hour", value: "Happy Hour" },
  { label: "Monday – Thursday", value: "Monday – Thursday" },
  { label: "Monday – Friday", value: "Monday – Friday" },
  { label: "Weekend Special", value: "Weekend Special" },
  { label: "House Signature", value: "House Signature" },
  { label: "Chef's Feature", value: "Chef's Feature" },
  { label: "Seasonal Offer", value: "Seasonal Offer" },
  { label: "Lunch Special", value: "Lunch Special" },
  { label: "Events & Groups", value: "Events & Groups" },
  { label: "No Badge", value: "" },
];

export const WEEKDAY_ORDER = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export type WeekdayShort = (typeof WEEKDAY_ORDER)[number];

function formatCalendarDate(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const dt = new Date(year, month, day);
  if (Number.isNaN(dt.getTime())) return isoDate;
  return dt.toLocaleDateString("en-CA", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatClockTime(hhmm: string): string {
  const parts = hhmm.split(":");
  if (parts.length !== 2) return hhmm;
  const hour24 = Number(parts[0]);
  const minute = Number(parts[1]);
  if (Number.isNaN(hour24) || Number.isNaN(minute)) return hhmm;
  const suffix = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${String(minute).padStart(2, "0")} ${suffix}`;
}

function formatDaysSelection(days: string[]): string {
  const ordered = WEEKDAY_ORDER.filter((d) => days.includes(d));
  if (ordered.length === 0) return "";
  if (ordered.length === 7) return "Daily";

  // Detect contiguous range within Mon..Sun
  const indices = ordered.map((d) => WEEKDAY_ORDER.indexOf(d));
  const isContiguous = indices.every((idx, i) => i === 0 || idx === indices[i - 1] + 1);
  if (isContiguous && ordered.length >= 2) {
    return `${ordered[0]} – ${ordered[ordered.length - 1]}`;
  }
  return ordered.join(", ");
}

export function formatPromoSchedule(config?: PromoScheduleConfig): string {
  if (!config) return "";
  const segments: string[] = [];

  if (config.days && config.days.length > 0) {
    const dayLabel = formatDaysSelection(config.days);
    if (dayLabel) segments.push(dayLabel);
  }

  if (config.startDate && config.endDate) {
    if (config.startDate === config.endDate) {
      segments.push(formatCalendarDate(config.startDate));
    } else {
      const startParts = config.startDate.split("-");
      const endParts = config.endDate.split("-");
      if (startParts[0] === endParts[0]) {
        const startShort = new Date(
          Number(startParts[0]),
          Number(startParts[1]) - 1,
          Number(startParts[2])
        ).toLocaleDateString("en-CA", { month: "short", day: "numeric" });
        segments.push(`${startShort} – ${formatCalendarDate(config.endDate)}`);
      } else {
        segments.push(
          `${formatCalendarDate(config.startDate)} – ${formatCalendarDate(config.endDate)}`
        );
      }
    }
  } else if (config.startDate) {
    segments.push(`From ${formatCalendarDate(config.startDate)}`);
  } else if (config.endDate) {
    segments.push(`Until ${formatCalendarDate(config.endDate)}`);
  }

  if (config.startTime && config.endTime) {
    segments.push(`${formatClockTime(config.startTime)} – ${formatClockTime(config.endTime)}`);
  } else if (config.startTime) {
    segments.push(`From ${formatClockTime(config.startTime)}`);
  } else if (config.endTime) {
    segments.push(`Until ${formatClockTime(config.endTime)}`);
  }

  return segments.join(" • ");
}

export function getSectionDisplayName(domain?: string): string {
  if (domain === "bar") return "Tandùr Bar";
  if (domain === "both") return "Kitchen & Bar";
  return "Tandùr Kitchen";
}

export const defaultPromotions: PromotionItem[] = [
  {
    id: "promo-biryani-dum",
    title: "Slow-Dum Biryani Special",
    subtitle: "Subz Dum Biryani & Murg Dum Biryani",
    description:
      "Fragrant long-grain basmati slow-cooked under sealed dum with saffron, caramelised onions, fresh mint, and hand-roasted whole spices — served steaming hot with house raita.",
    badge: "Limited Feature",
    domain: "kitchen",
    offerPrice: "Veg $8.99 • Murg $9.99",
    scheduleText: "Nov 27 – Nov 29, 2026 • 12:00 PM – 10:00 PM",
    scheduleConfig: {
      startDate: "2026-11-27",
      endDate: "2026-11-29",
      days: [],
      startTime: "12:00",
      endTime: "22:00",
    },
    image: "/assets/promotions/biryani-special.webp",
    ctaLabel: "Reserve Dining Table",
    ctaHref: "#reserve",
    terms: "Offer valid during featured dates at 2501 Third Line Unit # D4, Oakville while quantities last.",
    active: true,
    featured: true,
    displayOrder: 1,
  },
  {
    id: "promo-happy-hour",
    title: "Craft Bar Happy Hour",
    subtitle: "Cocktails, Draught Pints & Bar Small Bites",
    description:
      "Step beneath the warm Edison canopy at Tandùr Craft Bar for relaxed mid-week Happy Hour pours, Indian-botanical cocktails, crisp Crispy Corn, and Masala Peanuts.",
    badge: "Monday – Thursday",
    domain: "bar",
    offerPrice: "Happy Hour Specials",
    scheduleText: "Mon – Thu • 3:00 PM – 6:00 PM",
    scheduleConfig: {
      startDate: "",
      endDate: "",
      days: ["Mon", "Tue", "Wed", "Thu"],
      startTime: "15:00",
      endTime: "18:00",
    },
    image: "/assets/bar/bar-menu-rocks-tent.webp",
    ctaLabel: "Reserve at Craft Bar",
    ctaHref: "#reserve-bar",
    terms: "Offered Monday through Thursday in the Craft Bar & Lounge. Responsible service applies.",
    active: true,
    featured: true,
    displayOrder: 2,
  },
  {
    id: "promo-amritsari-kulcha",
    title: "Amritsari Kulcha & Chole Tradition",
    subtitle: "900°F Charcoal Clay Oven Specialty",
    description:
      "Hand-stretched flaky stuffed kulchas baked fresh to order against blistering clay walls — paired with rich slow-simmered Pindi Chole, pickled sirka onions, and house chutneys.",
    badge: "House Signature",
    domain: "kitchen",
    offerPrice: "From $14",
    scheduleText: "Daily • 12:00 PM – 10:00 PM",
    scheduleConfig: {
      startDate: "",
      endDate: "",
      days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      startTime: "12:00",
      endTime: "22:00",
    },
    image: "/assets/gallery/kulcha_offer_2.webp",
    ctaLabel: "Explore Kitchen Menu",
    ctaHref: "/menu",
    terms: "All breads and kulchas are baked fresh to order in our Oakville dining room.",
    active: true,
    featured: false,
    displayOrder: 3,
  },
  {
    id: "promo-group-celebrations",
    title: "Group Dining & Catering Packages",
    subtitle: "Reserved Table Groups, Cocktail Mixers & Live Tandoor",
    description:
      "Host birthdays, corporate lunches, and family milestones with reserved restaurant table sections in Oakville or drop-off, chafing setup, and live tandoor catering across the GTA.",
    badge: "Events & Groups",
    domain: "both",
    offerPrice: "Custom Tailored Quote",
    scheduleText: "Daily • Advance Inquiry",
    scheduleConfig: {
      startDate: "",
      endDate: "",
      days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      startTime: "",
      endTime: "",
    },
    image: "/assets/promotions/feast-spread.webp",
    ctaLabel: "Plan Group Event",
    ctaHref: "/group-dining",
    terms: "Request-to-book coordination with our hospitality team; all menus customizable for dietary needs.",
    active: true,
    featured: false,
    displayOrder: 4,
  },
];
