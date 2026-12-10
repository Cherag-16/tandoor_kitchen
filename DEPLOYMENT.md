# Deployment & Operations Guide — tandùr Kitchen & Bar

## 1. Architecture
- **Frontend & APIs:** Next.js 15 App Router (Serverless API Route Handlers on Vercel)
- **Database & Auth:** Firebase Cloud Firestore (Standard Edition, Spark or Blaze) + Firebase Authentication
- **Email:** Resend Transactional Emails
- **DNS:** Domain Registrar / Cloudflare DNS

## 2. Environment Variables (Local `.env.local` & Vercel Project Settings)
Copy `.env.example` and populate:
- `NEXT_PUBLIC_SITE_URL` — Live canonical URL (`https://tandoor-kitchen-kohl.vercel.app` while previewing on Vercel, then switch to your verified custom domain e.g. `https://tandurkitchen.ca` once DNS points)
- `NEXT_PUBLIC_FIREBASE_*` — Web App SDK config (`API_KEY`, `AUTH_DOMAIN`, `PROJECT_ID`, `STORAGE_BUCKET`, `MESSAGING_SENDER_ID`, `APP_ID`) from Firebase Console → Project Settings
- `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` — Service account credentials from Firebase Console → Project Settings → Service Accounts (Server-only; never mark `NEXT_PUBLIC_`)
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `STAFF_EMAIL=tanduroakville@gmail.com` (receives all reservations, catering & private dining leads)
- Optional analytics & webmaster verification: `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_VERIFICATION`, `INDEXNOW_KEY`

> **Vercel Paste Formatting Rules:**
> - Enter **raw unquoted values** in the Vercel Environment Variables UI (do **not** paste surrounding `"..."` quotes from `.env.local` around `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, `NEXT_PUBLIC_FIREBASE_*`, or `RESEND_FROM_EMAIL`).
> - For `FIREBASE_PRIVATE_KEY`, paste `-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n` cleanly without extra outer quotes (`admin.ts` converts `\n` automatically).
> - Always add or update `NEXT_PUBLIC_*` variables **before** deploying (or trigger **Redeploy** afterward), because Next.js embeds `NEXT_PUBLIC_*` into the client bundle at build time.

## 3. Deploying to Vercel (GitHub → Vercel)
1. Verify `.env.local` and `_media_backup/` are **not** staged (`git status --short` must exclude them).
2. Stage, commit, and push application changes to GitHub (`origin/main`), then let Vercel auto-deploy (or click **Deploy / Redeploy** in **Vercel → Project → Deployments**).
   - Ensure Vercel **Framework Preset** is `Next.js`, **Build Command** is `npm run build`, and **Node.js Version** is **`22.x`** (matching `"engines": { "node": "22.x" }` in `package.json`, required by `firebase-admin@14` and `jwks-rsa` / `jose`).
   - `.vercelignore` excludes local backup/workspace folders automatically during deployment.

## 4. Firebase Setup Checklist (`tandur-kitchen-oakville`)
1. Enable **Firebase Authentication** → Email/Password provider. Under **Authentication → Settings → Authorized domains**, add BOTH your `.vercel.app` domain (e.g. `tandoor-kitchen-kohl.vercel.app`) and your final custom domain alongside `localhost` — otherwise `/admin` login fails in production with `auth/unauthorized-domain`.
2. Create a Cloud Firestore database (Standard Edition, region e.g. `northamerica-northeast1` Montreal or `northamerica-northeast2` Toronto for low Ontario latency).
3. Deploy rules and indexes using the Google account that owns or has Editor/Owner access on the Firebase project:
   ```powershell
   npx -y firebase-tools@latest login --reauth
   npx -y firebase-tools@latest use tandur-kitchen-oakville
   npx -y firebase-tools@latest deploy --only firestore
   ```
   *(If `firebase use` says invalid project selection, the CLI is logged into a different Gmail than the Firebase Console owner — either re-authenticate with the owner Gmail or invite the CLI Gmail under Firebase Console → Project Settings → Users and permissions.)*
4. Create your first Staff Admin account in **Firebase Authentication → Users**, copy their **UID**, and create document `admin_users/{uid}` in Firestore:
   ```json
   {
     "uid": "<USER_UID>",
     "email": "tanduroakville@gmail.com",
     "role": "owner",
     "active": true
   }
   ```
5. Sign in to `/admin` on the deployed site and click **Seed All 118 Verified Items to Firestore** under **Menu Catalog**.
6. **Spark → Blaze Note:** Firebase Spark provides limited daily reads/writes/auth quotas without uptime SLA; upgrading to Blaze pay-as-you-go requires zero code changes.

## 5. Resend Email Domain Verification (SPF, DKIM, DMARC)
1. While `RESEND_FROM_EMAIL` uses `tandùr Kitchen & Bar <onboarding@resend.dev>`, Resend only delivers to your own Resend account email (`tanduroakville@gmail.com`), and customer confirmation emails to guest addresses return a delivery warning (database saves still succeed).
2. To enable customer confirmation emails in production, add your domain in **Resend → Domains**, publish the Resend `SPF` (`TXT`), `DKIM` (`TXT`/`CNAME`), and `DMARC` (`TXT _dmarc`) DNS records in Cloudflare or your domain registrar, wait for `Verified`, and update `RESEND_FROM_EMAIL` (e.g. `tandùr Kitchen & Bar <reservations@tandurkitchen.ca>`) in Vercel → Redeploy.

## 6. Post-Deploy Live Verification Checklist
1. Open `https://<your-domain>/api/health` first and confirm `ok: true`, `nodeVersion` is `v22.x`, and `firebaseInitialized: true`.
2. Open `https://<your-domain>/admin`, sign in with the Firebase Auth owner account (`tanduroakville@gmail.com`), confirm Overview loads, and click **Seed All 118 Verified Items to Firestore** under **Menu Catalog**.
2. Submit a test **Kitchen** reservation (`/`), a **Bar** reservation (`/bar`), a **Catering** enquiry (`/catering`), and a **Private Dining** request (`/private-dining`).
3. Confirm each appears inside `/admin` (backed by Firestore collections `reservations`, `catering_inquiries`, `private_dining_inquiries`) and delivers a staff email to `tanduroakville@gmail.com`.
4. Confirm `GET /sitemap.xml`, `GET /robots.txt`, and `GET /llms.txt` resolve with HTTP `200` on your deployed domain.

## 7. Google Search Console & Bing Webmaster Tools
1. Deploy to Vercel with `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_VERIFICATION` set (or verify via DNS `TXT` record).
2. Submit `https://<your-domain>/sitemap.xml` in both Google Search Console and Bing Webmaster Tools.
3. Inspect `/`, `/menu`, `/bar`, `/bar/menu`, `/catering`, `/private-dining`, and `/contact` via URL Inspection.

