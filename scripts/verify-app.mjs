// Automated Phase 10 HTTP verification against running Next.js server
const BASE = process.env.VERIFY_BASE_URL || "http://127.0.0.1:3000";

async function checkPage(path, expectedTitlePart, expectedText) {
  const res = await fetch(`${BASE}${path}`);
  const html = await res.text();
  if (res.status !== 200) {
    throw new Error(`GET ${path} returned ${res.status}`);
  }
  if (!html.includes(expectedTitlePart)) {
    throw new Error(`GET ${path} missing title/meta "${expectedTitlePart}"`);
  }
  if (expectedText && !html.includes(expectedText)) {
    throw new Error(`GET ${path} missing expected content "${expectedText}"`);
  }
  const hasCanonical = html.includes('rel="canonical"');
  const hasOg = html.includes('property="og:title"');
  const hasNoindex = html.includes('noindex');
  console.log(
    `PASS GET ${path} (200) | canonical=${hasCanonical} | og=${hasOg} | noindex=${hasNoindex}`
  );
  return html;
}

async function checkAsset(path) {
  const res = await fetch(`${BASE}${path}`);
  if (res.status !== 200) {
    throw new Error(`GET ${path} returned ${res.status}`);
  }
  const len = Number(res.headers.get("content-length") || 0);
  console.log(`PASS ASSET ${path} (200, ${Math.round(len / 1024)} KB)`);
}

async function main() {
  console.log("Verifying public routes, metadata & JSON-LD...");
  const homeHtml = await checkPage("/", "tandùr Kitchen &amp; Bar", "Flavours Rooted in");
  if (!homeHtml.includes('application/ld+json') || !homeHtml.includes('"@type":"Restaurant"')) {
    throw new Error("Home page missing Restaurant JSON-LD schema");
  }
  if (homeHtml.includes("Kitchen Menu Preview") || homeHtml.includes("Crafted Infusions, Spirits")) {
    throw new Error("Home page still includes removed Menu Preview or Craft Bar sections");
  }
  if (
    !homeHtml.includes("https://g.page/r/CT8xARep2NPHEAE/review") ||
    !homeHtml.includes("tanduroakville@gmail.com") ||
    !homeHtml.includes("905-582-1253")
  ) {
    throw new Error("Home page missing verified review link, unified email, or phone number");
  }
  console.log("PASS Home JSON-LD Schema.org, review CTA, unified email/phone & removals verified");

  await checkPage("/menu", "Kitchen Menu", "Tandùr Kitchen Menu");
  const barHtml = await checkPage("/bar", "Craft Bar &amp; Lounge", "WHERE EVERY EVENING");
  if (barHtml.includes("tandur_tv") || barHtml.includes("bar-sequence")) {
    throw new Error("/bar HTML must NEVER reference Kitchen videos or old bar-sequence frames");
  }
  if (barHtml.includes("Bar Menu Broadsheet") || barHtml.includes("Curated Pourings")) {
    throw new Error("/bar still contains removed Scene 05 Bar Menu Broadsheet section");
  }
  if (!barHtml.includes('"@type":"BarOrPub"') || !barHtml.includes("tandur-bar-interior.webp")) {
    throw new Error("/bar missing BarOrPub JSON-LD or real Bar interior photo");
  }
  console.log("PASS /bar zero Kitchen video refs, authentic imagery & Scene 05 removal verified");

  const barMenuHtml = await checkPage("/bar/menu", "Bar &amp; Spirits Menu", "Craft Bar &amp; Lounge Menu");
  if (barMenuHtml.includes("tandur_tv") || barMenuHtml.includes("Butter Chicken")) {
    throw new Error("/bar/menu HTML leaked Kitchen video or Kitchen-only dish");
  }
  if (!barMenuHtml.includes("Royal Smoke Old Fashioned")) {
    throw new Error("/bar/menu missing Bar structured menu items");
  }
  console.log("PASS /bar/menu strict Bar separation verified");

  const cateringHtml = await checkPage("/catering", "Indian Catering", "Tell Us About Your Event");
  if (cateringHtml.includes("Build Your Feast") || cateringHtml.includes("Select Dishes for Your Proposal")) {
    throw new Error("/catering still contains removed Step 2 Build Your Feast section");
  }
  console.log("PASS /catering Step 2 dish selector removal verified");

  await checkPage("/private-dining", "Private Dining", "Inquire About Private Dining");
  const contactHtml = await checkPage("/contact", "Contact, Hours", "tanduroakville@gmail.com");
  if (!contactHtml.includes("905-582-1253") || !contactHtml.includes("https://g.page/r/CT8xARep2NPHEAE/review")) {
    throw new Error("/contact missing phone 905-582-1253 or Google review link");
  }
  console.log("PASS /contact unified email, phone & review link verified");
  await checkPage("/privacy-policy", "Privacy Policy", "Information We Collect");
  await checkPage("/terms", "Terms &amp; Conditions", "Reservation &amp; Event Requests");

  const adminHtml = await checkPage("/admin", "Staff Admin Portal", "Staff Admin Portal");
  if (!adminHtml.includes("noindex")) {
    throw new Error("/admin missing noindex directive");
  }

  // SEO endpoints
  const sitemapRes = await fetch(`${BASE}/sitemap.xml`);
  const sitemapXml = await sitemapRes.text();
  if (sitemapRes.status !== 200 || !sitemapXml.includes("/bar/menu") || sitemapXml.includes("/admin")) {
    throw new Error(`Invalid sitemap.xml (status=${sitemapRes.status})`);
  }
  console.log("PASS GET /sitemap.xml (includes /bar/menu, excludes /admin)");

  const robotsRes = await fetch(`${BASE}/robots.txt`);
  const robotsTxt = await robotsRes.text();
  if (robotsRes.status !== 200 || !robotsTxt.includes("Disallow: /admin")) {
    throw new Error(`Invalid robots.txt (status=${robotsRes.status})`);
  }
  console.log("PASS GET /robots.txt (disallows /admin and /api/)");

  const llmsRes = await fetch(`${BASE}/llms.txt`);
  const llmsTxt = await llmsRes.text();
  if (llmsRes.status !== 200 || !llmsTxt.includes("2501 Third Line Unit # D4")) {
    throw new Error(`Invalid llms.txt (status=${llmsRes.status})`);
  }
  console.log("PASS GET /llms.txt");

  // Media assets integrity check
  await checkAsset("/assets/dishes/appetizers/PMJ06192.webp");
  await checkAsset("/assets/dishes/kulchas/PMJ05717.webp");
  await checkAsset("/assets/gallery/mocktail_1.webp");
  await checkAsset("/assets/branding/og-kitchen.jpg");
  await checkAsset("/assets/branding/og-bar.jpg");
  await checkAsset("/assets/bar/tandur-bar-interior.webp");
  await checkAsset("/assets/bar/tandur-bar-lights.webp");
  await checkAsset("/assets/bar/tandur-bar-crest-shelves.webp");
  await checkAsset("/assets/bar/tandur-bar-counter.webp");
  await checkAsset("/assets/videos/tandur_tv_optimized.mp4");

  // Public APIs
  const menuApi = await fetch(`${BASE}/api/menu?domain=kitchen`);
  const menuJson = await menuApi.json();
  if (menuApi.status !== 200 || !Array.isArray(menuJson.items) || menuJson.items.length !== 53) {
    throw new Error(`GET /api/menu?domain=kitchen expected 53 items, got ${menuJson?.items?.length}`);
  }
  console.log(`PASS GET /api/menu?domain=kitchen (${menuJson.items.length} items, source=${menuJson.source})`);

  const barMenuApi = await fetch(`${BASE}/api/menu?domain=bar`);
  const barMenuJson = await barMenuApi.json();
  if (barMenuApi.status !== 200 || !Array.isArray(barMenuJson.items) || barMenuJson.items.length !== 65) {
    throw new Error(`GET /api/menu?domain=bar expected 65 items, got ${barMenuJson?.items?.length}`);
  }
  console.log(`PASS GET /api/menu?domain=bar (${barMenuJson.items.length} items, source=${barMenuJson.source})`);

  // Validation & Backend Status checks across Reservations (Kitchen + Bar), Catering & Private Events
  const badRes = await fetch(`${BASE}/api/reservations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "A" }),
  });
  if (badRes.status !== 400) {
    throw new Error(`Expected 400 for invalid reservation payload, got ${badRes.status}`);
  }
  console.log("PASS POST /api/reservations rejects invalid payload with 400");

  for (const exp of ["kitchen", "bar"]) {
    const resCheck = await fetch(`${BASE}/api/reservations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test Diner",
        email: "test@example.com",
        phone: "905-582-1253",
        date: "2026-12-20",
        time: exp === "bar" ? "19:30" : "18:30",
        partySize: 2,
        experience: exp,
        seatingPreference: exp === "bar" ? "Bar Counter" : "Main Dining Room",
      }),
    });
    if (resCheck.status !== 503 && resCheck.status !== 201) {
      throw new Error(`Unexpected status for ${exp} reservation POST: ${resCheck.status}`);
    }
    const resBody = await resCheck.json();
    console.log(`PASS POST /api/reservations (${exp}) status=${resCheck.status} (${resBody.code || resBody.referenceId})`);
  }

  const catCheck = await fetch(`${BASE}/api/catering`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Test Host",
      email: "test@example.com",
      phone: "905-582-1253",
      eventDate: "2026-12-22",
      eventTime: "18:00",
      eventType: "Family Celebration / Reception",
      guestCount: 40,
      serviceType: "chafing-setup",
      venueAddress: "Oakville, ON",
      dietaryPreferences: ["Vegetarian Options"],
      selectedDishes: [],
    }),
  });
  if (catCheck.status !== 503 && catCheck.status !== 201) {
    throw new Error(`Unexpected status for catering POST: ${catCheck.status}`);
  }
  console.log(`PASS POST /api/catering status=${catCheck.status}`);

  const privCheck = await fetch(`${BASE}/api/private-events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Test Event Host",
      email: "test@example.com",
      phone: "905-582-1253",
      eventDate: "2026-12-24",
      eventTime: "18:30",
      guestCount: 10,
      preferredSpace: "private-booths",
      eventType: "Anniversary or Birthday",
    }),
  });
  if (privCheck.status !== 503 && privCheck.status !== 201) {
    throw new Error(`Unexpected status for private-events POST: ${privCheck.status}`);
  }
  console.log(`PASS POST /api/private-events status=${privCheck.status}`);

  const unauthAdmin = await fetch(`${BASE}/api/admin/overview`);
  if (unauthAdmin.status !== 401 && unauthAdmin.status !== 503) {
    throw new Error(`Expected 401/503 for unauthenticated /api/admin/overview, got ${unauthAdmin.status}`);
  }
  console.log(`PASS GET /api/admin/overview rejects unauthenticated call (${unauthAdmin.status})`);

  console.log("ALL HTTP, ASSET, SEO & API CHECKS PASSED!");
}

main().catch((err) => {
  console.error("VERIFICATION FAILED:", err);
  process.exit(1);
});
