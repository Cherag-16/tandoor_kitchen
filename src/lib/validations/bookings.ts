import { z } from "zod";

const phoneRegex = /^(?:\+?1[-\s.]*)?[(]?[0-9]{3}[)]?[-\s.]*[0-9]{3}[-\s.]*[0-9]{4,6}$/;

export const reservationSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  email: z.string().trim().email("Please enter a valid email address").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(24)
    .regex(phoneRegex, "Please enter a valid Canadian/North American phone number"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid date"),
  time: z.string().regex(/^\d{2}:\d{2}$/, "Please choose a valid time slot"),
  partySize: z.coerce.number().int().min(1).max(24),
  experience: z.enum(["kitchen", "bar"]),
  seatingPreference: z.enum([
    "Main Dining Room",
    "Bar Counter",
    "Cocktail Lounge",
    "Group Table",
    "Private Booth",
  ]),
  specialRequests: z.string().trim().max(500).optional().default(""),
  idempotencyKey: z.string().trim().max(80).optional(),
  _gotcha: z.string().max(0).optional().default(""),
});

export const cateringInquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  email: z.string().trim().email("Please enter a valid email address").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(24)
    .regex(phoneRegex, "Please enter a valid phone number"),
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please select an event date"),
  eventTime: z.string().regex(/^\d{2}:\d{2}$/, "Please select an event time"),
  eventType: z.string().trim().min(2).max(80),
  guestCount: z.coerce.number().int().min(10, "Minimum 10 guests for catering").max(1000),
  serviceType: z.enum(["drop-off", "chafing-setup", "full-service", "live-tandoor"]),
  venueAddress: z.string().trim().min(4, "Please provide the event city or venue address").max(220),
  dietaryPreferences: z.array(z.string().trim().max(60)).max(10).default([]),
  selectedDishes: z.array(z.string().trim().max(100)).max(40).default([]),
  additionalNotes: z.string().trim().max(800).optional().default(""),
  idempotencyKey: z.string().trim().max(80).optional(),
  _gotcha: z.string().max(0).optional().default(""),
});

export const privateDiningSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  email: z.string().trim().email("Please enter a valid email address").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(24)
    .regex(phoneRegex, "Please enter a valid phone number"),
  company: z.string().trim().max(120).optional().default(""),
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please select a target date"),
  eventTime: z.string().regex(/^\d{2}:\d{2}$/, "Please select a preferred time"),
  guestCount: z.coerce.number().int().min(20, "Group dining bookings start from 20 guests").max(120),
  preferredSpace: z.enum(["large-group", "full-buyout", "private-booths", "cocktail-lounge"]),
  eventType: z.string().trim().min(2).max(80),
  menuPreference: z.string().trim().max(240).optional().default(""),
  additionalNotes: z.string().trim().max(800).optional().default(""),
  idempotencyKey: z.string().trim().max(80).optional(),
  _gotcha: z.string().max(0).optional().default(""),
});

export const adminStatusPatchSchema = z.object({
  status: z.enum(["pending", "confirmed", "declined", "cancelled", "contacted", "completed"]),
  staffNote: z.string().trim().max(400).optional(),
  sendEmail: z.boolean().optional().default(true),
});

export const menuItemWriteSchema = z.object({
  id: z.string().trim().min(2).max(80).optional(),
  name: z.string().trim().min(2).max(120),
  domain: z.enum(["kitchen", "bar"]),
  category: z.enum([
    "appetizers",
    "mains",
    "biryanis",
    "breads",
    "sides",
    "desserts",
    "drinks",
    "cocktails",
    "mocktails",
    "small-bites",
    "spirits",
    "beer-wine",
  ]),
  subcategory: z.string().trim().max(40).optional().default(""),
  dietaryType: z.enum(["veg", "non-veg", "neutral"]).optional().default("veg"),
  description: z.string().trim().max(500).optional().default(""),
  price: z.coerce.number().min(0).max(2000),
  variants: z
    .array(z.object({ label: z.string().trim().max(30), price: z.coerce.number().min(0) }))
    .max(5)
    .optional(),
  image: z.string().trim().max(300).optional(),
  tags: z.array(z.enum(["Chef Sp.", "Nut-free", "Gluten-free", "Vegan"])).max(4).optional().default([]),
  featured: z.boolean().optional().default(false),
  available: z.boolean().optional().default(true),
  displayOrder: z.coerce.number().int().min(0).max(9999).optional().default(100),
});

export const restaurantSettingsSchema = z.object({
  phoneFormatted: z.string().trim().min(7).max(30),
  email: z.string().trim().email().max(120),
  cateringEmail: z.string().trim().email().max(120),
  hoursDisplay: z.string().trim().min(4).max(100),
  reservationsPaused: z.boolean().default(false),
  maxOnlinePartySize: z.coerce.number().int().min(2).max(30).default(12),
  noticeBanner: z.string().trim().max(240).optional().default(""),
});

export const promoScheduleConfigSchema = z
  .object({
    startDate: z.string().trim().max(20).optional().default(""),
    endDate: z.string().trim().max(20).optional().default(""),
    days: z.array(z.string().trim().max(10)).max(7).optional().default([]),
    startTime: z.string().trim().max(10).optional().default(""),
    endTime: z.string().trim().max(10).optional().default(""),
  })
  .optional();

export const promotionWriteSchema = z.object({
  id: z.string().trim().min(2).max(80).optional(),
  title: z.string().trim().min(2, "Title is required").max(120),
  subtitle: z.string().trim().max(160).optional().default(""),
  description: z.string().trim().min(4, "Description is required").max(600),
  badge: z.string().trim().max(60).optional().default(""),
  domain: z.enum(["kitchen", "bar", "both"]).default("kitchen"),
  offerPrice: z.string().trim().max(80).optional().default(""),
  scheduleText: z.string().trim().max(160).optional().default(""),
  scheduleConfig: promoScheduleConfigSchema,
  image: z
    .string()
    .trim()
    .min(1, "Please upload a promotion photo")
    .max(450_000, "Uploaded photo is too large; please pick a smaller image")
    .refine(
      (val) =>
        val.startsWith("/assets/") ||
        val.startsWith("https://") ||
        /^data:image\/(webp|jpeg|jpg|png);base64,/i.test(val),
      "Photo must be a valid uploaded JPG, PNG, or WebP image"
    ),
  ctaLabel: z.string().trim().max(50).optional().default("Reserve a Table"),
  ctaHref: z.string().trim().max(120).optional().default("#reserve"),
  terms: z.string().trim().max(280).optional().default(""),
  active: z.boolean().optional().default(true),
  featured: z.boolean().optional().default(false),
  displayOrder: z.coerce.number().int().min(0).max(999).optional().default(10),
});

export type PromotionWriteInput = z.infer<typeof promotionWriteSchema>;
export type ReservationInput = z.infer<typeof reservationSchema>;
export type CateringInquiryInput = z.infer<typeof cateringInquirySchema>;
export type PrivateDiningInput = z.infer<typeof privateDiningSchema>;

