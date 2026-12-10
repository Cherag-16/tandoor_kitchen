# SPEC.md — Tandùr Kitchen & Craft Bar

> **Status**: `FINALIZED` (Full redesign, dual Kitchen & Bar architecture, API & Firebase layer, Admin Console, Media Optimization, and Technical SEO implemented; external credentials documented in `.env.example` & `DEPLOYMENT.md`.)

## Vision
Transform the existing Next.js 15 / React 19 website for **tandùr Kitchen & Bar** (2501 Third Line Unit # D4, Oakville, ON) into two cohesive yet visually distinct hospitality environments under one brand:
1. **Tandùr Kitchen** — Warm cream parchment (`#FAF6F0`), terracotta (`#9E4B2F`), brass (`#BA8F4D`), natural wood/botanicals, editorial menu presentation, heritage storytelling, catering enquiry builder, and private dining planner.
2. **Tandùr Craft Bar & Lounge** — Smoked charcoal (`#120B08`), deep espresso, warm amber/candlelight brass, frosted dark glass, dedicated Bar experience + Bar menu, and scroll-controlled cinematic immersion.

Powered by **Next.js API Route Handlers + Firebase (Firestore + Authentication) + Resend**, deployed cleanly on **Vercel**, with full technical and local Canadian SEO.

## Verified Business Baseline (From Repo & Print Menu Proofs)
- **Name**: `tandùr Kitchen & Bar`
- **Address**: `2501 Third Line Unit # D4, Oakville, ON L6M 5A9, Canada`
- **Phone**: `+1 (905) 582-1253`
- **Hours**: Daily (Monday – Sunday) `12:00 PM – 10:00 PM`
- **Socials**: `@tandurkitchenandbar` (Instagram, Facebook, TikTok)
- **Verified Menu Data**:
  - Food Menu PDF (`Tandur_Food_Menu.pdf` / `FoodMenu_page_1..8.png`): `53` food/side/dessert items with `Chef Sp.`, `Nut-free`, `Gluten-free`, `Vegan` tags and allergy disclaimer.
  - Bar Menu PDF (`Tandur_Bar_Menu.pdf` / `BarMenu_page_1..2.png`): `24` items currently in `menuData.ts` (`9` Mocktails, `7` Small Bites, `8` Cocktails) **plus** `38` Spirits/Beer/Wine items visible on `BarMenu_page_2.png` (Vodka, Rum, Gin, Tequila, Beer On Tap/Bottle, Whisky, Wine) not yet encoded in `menuData.ts`.

## Strict Rules & Constraints
- No fabricated reviews, ratings, addresses, hours, prices, or fake backend success states.
- Vercel serverless compatible + Firebase Spark compatible (migration-ready for Blaze); no permanently running custom Node server, no Supabase/MongoDB/Cloud Functions.
- Preserve all original media assets outside `public/` (`_media_backup/assets`) before optimization.
- Maintain WCAG accessibility and `prefers-reduced-motion` support across all animations.

## Open Confirmations Needed Before Implementation Phases
1. Canonical production domain (`tandurkitchen.ca` vs `tandurkitchenandbar.ca` vs Vercel domain) & verified Resend sender email domain.
2. Firebase project ID + Vercel/Firebase environment credentials + initial Admin user email(s).
3. Bar POV footage confirmation (`tandur_tv.mp4` is a vertical compilation reel and `tandur_tv_2.mp4` is an upside-down copy; bar interior/bartender photography is absent except `mocktail_1.jpg` and `menu_social.jpg`).
4. Confirmation of unverified figures in existing code: Catering prices (`$38 / $48 / $62`), Private Dining capacities (`12 / 20–35 / 80+`), rating copy (`4.8` vs `4.9`), and review entries `t3`/`t4`.
5. Local `node_modules` junction replacement (`D:\Tandur_Kitchen_restaurant\node_modules` currently points to `D:\Tandur_Kitchen\node_modules`).

