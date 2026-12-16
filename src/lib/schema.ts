import { restaurantInfo } from "@/data/restaurantInfo";
import {
  barCategories,
  barMenuItems,
  kitchenCategories,
  kitchenMenuItems,
  MenuCategoryMeta,
  MenuItem,
} from "@/data/menuData";
import { getCanonicalBaseUrl } from "@/lib/seo";

function getVerifiedSocialLinks(): string[] {
  return [
    restaurantInfo.socials.instagram,
    restaurantInfo.socials.tiktok,
    restaurantInfo.socials.googleMaps,
  ];
}

function getPostalAddressSchema() {
  return {
    "@type": "PostalAddress",
    streetAddress: `${restaurantInfo.address.street} ${restaurantInfo.address.suite}`,
    addressLocality: restaurantInfo.address.city,
    addressRegion: restaurantInfo.address.province,
    postalCode: restaurantInfo.address.postalCode,
    addressCountry: "CA",
  };
}

function getGeoSchema() {
  return {
    "@type": "GeoCoordinates",
    latitude: restaurantInfo.geo.latitude,
    longitude: restaurantInfo.geo.longitude,
  };
}

function getOpeningHoursSchema() {
  return [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "12:00",
      closes: "22:00",
    },
  ];
}

const HALTON_AREA_SERVED = [
  { "@type": "City", name: "Oakville" },
  { "@type": "City", name: "Burlington" },
  { "@type": "City", name: "Mississauga" },
  { "@type": "City", name: "Milton" },
  { "@type": "AdministrativeArea", name: "Halton Region" },
];

export function generateRestaurantSchema() {
  const baseUrl = getCanonicalBaseUrl();
  const sameAs = getVerifiedSocialLinks();
  const address = getPostalAddressSchema();
  const geo = getGeoSchema();
  const openingHoursSpecification = getOpeningHoursSchema();
  const logoUrl = `${baseUrl}/assets/branding/tandur_logo_badge.png`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: restaurantInfo.legalName,
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: logoUrl,
        },
        sameAs,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: restaurantInfo.phone,
          contactType: "reservations",
          areaServed: "CA-ON",
          availableLanguage: ["English"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: restaurantInfo.legalName,
        publisher: { "@id": `${baseUrl}/#organization` },
        inLanguage: "en-CA",
      },
      {
        "@type": "Restaurant",
        "@id": `${baseUrl}/kitchen#restaurant`,
        name: restaurantInfo.legalName,
        alternateName: ["tandùr", "Tandur Kitchen", "Tandur Bar & Lounge"],
        description: restaurantInfo.description,
        url: `${baseUrl}/kitchen`,
        logo: logoUrl,
        telephone: restaurantInfo.phone,
        servesCuisine: ["Indian", "Tandoori", "Punjabi", "Contemporary Indian"],
        priceRange: "$$",
        acceptsReservations: "True",
        hasMenu: `${baseUrl}/menu`,
        parentOrganization: { "@id": `${baseUrl}/#organization` },
        areaServed: HALTON_AREA_SERVED,
        image: [
          `${baseUrl}/assets/branding/og-kitchen.jpg`,
          `${baseUrl}/assets/dishes/appetizers/PMJ06192.webp`,
          `${baseUrl}/assets/dishes/kulchas/PMJ05717.webp`,
        ],
        address,
        geo,
        openingHoursSpecification,
        sameAs,
      },
      {
        "@type": "BarOrPub",
        "@id": `${baseUrl}/#lounge`,
        name: restaurantInfo.barName,
        description: restaurantInfo.barDescription,
        url: baseUrl,
        logo: logoUrl,
        telephone: restaurantInfo.phone,
        priceRange: "$$",
        acceptsReservations: "True",
        hasMenu: `${baseUrl}/bar/menu`,
        parentOrganization: { "@id": `${baseUrl}/#organization` },
        areaServed: HALTON_AREA_SERVED,
        image: [
          `${baseUrl}/assets/branding/og-bar.jpg`,
          `${baseUrl}/assets/bar/tandur-bar-interior.webp`,
          `${baseUrl}/assets/bar/tandur-bartender.webp`,
          `${baseUrl}/assets/bar/royal-smoke-old-fashioned.webp`,
          `${baseUrl}/assets/bar/bombay-mango-margarita.webp`,
        ],
        address,
        geo,
        openingHoursSpecification,
        sameAs,
      },
    ],
  };
}

export function generateWebPageSchema({
  name,
  description,
  path,
  aboutId,
}: {
  name: string;
  description: string;
  path: string;
  aboutId?: "lounge" | "restaurant";
}) {
  const baseUrl = getCanonicalBaseUrl();
  const pageUrl = `${baseUrl}${path === "/" ? "/" : path}`;
  const targetId =
    aboutId === "restaurant" ? `${baseUrl}/kitchen#restaurant` : `${baseUrl}/#lounge`;

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name,
    description,
    inLanguage: "en-CA",
    isPartOf: { "@id": `${baseUrl}/#website` },
    about: { "@id": targetId },
  };
}

export function generateBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  const baseUrl = getCanonicalBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path === "/" ? "/" : item.path}`,
    })),
  };
}

function buildMenuSchema({
  id,
  name,
  description,
  url,
  categories,
  items,
}: {
  id: string;
  name: string;
  description: string;
  url: string;
  categories: MenuCategoryMeta[];
  items: MenuItem[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": id,
    name,
    description,
    url,
    inLanguage: "en-CA",
    hasMenuSection: categories.map((cat) => ({
      "@type": "MenuSection",
      name: cat.label,
      description: cat.subtitle,
      hasMenuItem: items
        .filter((item) => item.category === cat.id)
        .map((item) => {
          const priceValue =
            typeof item.price === "number"
              ? item.price
              : item.variants?.[0]?.price ?? 0;
          return {
            "@type": "MenuItem",
            name: item.name,
            ...(item.description ? { description: item.description } : {}),
            ...(priceValue > 0
              ? {
                  offers: {
                    "@type": "Offer",
                    price: priceValue.toFixed(2),
                    priceCurrency: "CAD",
                  },
                }
              : {}),
          };
        }),
    })),
  };
}

export function generateBarMenuSchema() {
  const baseUrl = getCanonicalBaseUrl();
  const onlyBarItems = barMenuItems.filter(
    (item) => item.domain === "bar" && item.available !== false
  );

  return buildMenuSchema({
    id: `${baseUrl}/bar/menu#menu`,
    name: `${restaurantInfo.barName} Menu`,
    description:
      "Verified botanical cocktails, zero-proof spice mocktails, bar bites, spirits, whisky, draught beer, and wine at Tandùr Bar & Lounge in Oakville.",
    url: `${baseUrl}/bar/menu`,
    categories: barCategories,
    items: onlyBarItems,
  });
}

export function generateKitchenMenuSchema() {
  const baseUrl = getCanonicalBaseUrl();
  const onlyKitchenItems = kitchenMenuItems.filter(
    (item) => item.domain === "kitchen" && item.available !== false
  );

  return buildMenuSchema({
    id: `${baseUrl}/menu#menu`,
    name: `${restaurantInfo.legalName} Dining Menu`,
    description:
      "Verified Indian appetizers, tandoori clay-oven skewers, Amritsari stuffed kulchas, heritage curries, dum biryanis, breads, and desserts at Tandùr Kitchen in Oakville.",
    url: `${baseUrl}/menu`,
    categories: kitchenCategories,
    items: onlyKitchenItems,
  });
}
