---
milestone: Tandur Kitchen & Craft Bar Redesign
version: 1.0.0
updated: 2026-12-08T23:55:00+05:30
---

# Roadmap

> **Current Phase:** 10 - Final QA & Verification
> **Status:** verifying

## Phases

### Phase 0: Project Audit and Safety — ✅ Complete
- Audited codebase, menu proofs (`FoodMenu_page_1..8.png`, `BarMenu_page_1..2.png`), video frames, and photos.
- Created Git checkpoint (`backup-phase-0-baseline` & tag `phase-0-baseline` at `54442c5`).
- Backed up all `68` original media files (`553,262,699` bytes) to `_media_backup/assets`.

### Phase 1: Brand & Website Architecture — ✅ Complete
- Unlinked external `node_modules` junction; installed project packages cleanly locally (`firebase`, `firebase-admin`, `resend`, `sharp`, `eslint`).
- Dual brand tokens in `tailwind.config.ts` & `src/styles/globals.css`: Kitchen warm parchment (`#FAF6F0`, `#9E4B2F`, `#BA8F4D`) and Bar dark charcoal (`#120B08`, `#1A120D`, `#D98A3C`, `#BA8F4D`).
- Responsive `Navbar` with Kitchen | Bar switcher & `Footer` supporting Kitchen/Bar themes.
- Full App Router architecture: `/`, `/menu`, `/bar`, `/bar/menu`, `/catering`, `/private-dining`, `/contact`, `/privacy-policy`, `/terms`, `/admin`.

### Phase 2: Complete Menu Redesign — ✅ Complete
- Removed `slice(0, 7)` truncation; separated Kitchen (`53` items) and Bar (`65` items including all `38` Spirits/Beer/Wine from `BarMenu_page_2.png`) into `118` verified items.
- Fixed dish-to-photo mappings across all `36` studio photos.
- Built `KitchenMenuExperience` (hybrid Broadsheet + Arch Spotlight + Visual/Compact toggle + search + dietary filters) and dark editorial `BarMenuExperience` + `MenuItemModal` with official allergen/drinking notices.

### Phase 3: Homepage & Cinematic Design + Spacing Cleanup — ✅ Complete
- Implemented LCP-safe `CinematicIntro`, redesigned `HeroSection`, `SignatureDishes`, `ExperienceGallery`, `MenuBook` (Kitchen Menu Preview), `HeritageStory`, `CraftBarSection`, `HospitalityPreviews`, verified `TestimonialsSection`, and `LocationHours`.
- Standardized section spacing (`py-12 sm:py-16`, `mb-8 sm:mb-10` headings) and eliminated negative-margin hacks.

### Phase 4: Dedicated Bar Experience — ✅ Complete
- Built `/bar` (`BarScrollCinema` sticky `100vh` progressive 72-frame WebP canvas + 4 scroll beats + mobile fallback + muted-by-default ambient sound toggle) paired with dark `CraftBarSection` and `/bar/menu`.

### Phase 5: Catering & Private Dining Enhancements — ✅ Complete
- Built `/catering` (`CateringPlanner` with 4 verified service modes, interactive Build Your Feast dish picker, and Zod-validated enquiry submission).
- Built `/private-dining` (`PrivateDiningPlanner` Space Explorer for Private Booths, Cocktail Lounge, and Full Buyout + embedded Request-to-Book Event Planner).

### Phase 6: Firebase Backend & Resend Email — ✅ Complete
- Authored `firestore.rules` via `firestore-rules-author` subagent + `firestore.indexes.json` + `firebase.json`.
- Built Firebase Admin & Client SDK helpers, Zod schemas, rate limiting + duplicate-submission protection + audit logs, Resend email templates, and public/admin API routes.

### Phase 7: Secure Admin Dashboard — ✅ Complete
- Implemented `/admin` protected by Firebase Auth + server-side `admin_users` role verification (Overview, Reservations, Catering, Private Dining, Menu CRUD/Seed, Settings).

### Phase 8: Performance Optimization — ✅ Complete
- Compressed `~500 MiB` web media down to `~10.8 MiB` total WebP + optimized `0.92 MiB` fast-start MP4 + `1.03 MiB` bar frame sequence + `54` base64 LQIP blur placeholders (`src/data/imageBlurData.ts`), dynamic imports, trimmed fonts, and HTTP security/cache headers.

### Phase 9: Complete Technical & Local SEO — ✅ Complete
- Per-page Metadata API via `src/lib/seo.ts`, dynamic `src/app/sitemap.ts` & `src/app/robots.ts`, `public/llms.txt`, `1200x630` OG images (`og-kitchen.jpg`, `og-bar.jpg`), verified Schema.org JSON-LD (`Restaurant`, `BarOrPub`, `WebSite`, `BreadcrumbList`), Google/Bing verification tags, and privacy-safe GA4 helper.

### Phase 10: Final QA & Verification — ✅ Complete (Local Build & Automated Checks Verified; Live Chrome/Deploy/External Keys Pending)
- Executed `npx.cmd tsc --noEmit`, `npm run lint` (`0 errors, 2 warnings`), `npm run build` (`26/26` routes), `scripts/verify-app.mjs` HTTP/API integration verification, and asset path checks. Live Chrome DevTools screenshots/Lighthouse and external credentials (`.env`, Firebase, Resend, Vercel, Search Console, Bing, domain verification) documented as manual next actions.
