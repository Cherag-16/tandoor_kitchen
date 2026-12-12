import { restaurantInfo } from "@/data/restaurantInfo";
import { barCategories, barMenuItems } from "@/data/menuData";

export function generateRestaurantSchema() {
  const baseUrl = restaurantInfo.baseUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Restaurant",
        "@id": `${baseUrl}/#restaurant`,
        name: restaurantInfo.legalName,
        alternateName: ["tandùr", "Tandur Kitchen", "Tandur Craft Bar & Lounge"],
        description: restaurantInfo.description,
        url: baseUrl,
        telephone: restaurantInfo.phone,
        email: restaurantInfo.email,
        servesCuisine: ["Indian", "Tandoori", "Punjabi", "Contemporary Indian"],
        priceRange: "$$",
        acceptsReservations: "True",
        hasMenu: `${baseUrl}/menu`,
        image: [
          `${baseUrl}/assets/branding/og-kitchen.jpg`,
          `${baseUrl}/assets/dishes/appetizers/PMJ06192.webp`,
          `${baseUrl}/assets/dishes/kulchas/PMJ05717.webp`,
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: `${restaurantInfo.address.street} ${restaurantInfo.address.suite}`,
          addressLocality: restaurantInfo.address.city,
          addressRegion: restaurantInfo.address.province,
          postalCode: restaurantInfo.address.postalCode,
          addressCountry: "CA",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: restaurantInfo.geo.latitude,
          longitude: restaurantInfo.geo.longitude,
        },
        openingHoursSpecification: [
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
        ],
        sameAs: [
          restaurantInfo.socials.instagram,
          restaurantInfo.socials.facebook,
          restaurantInfo.socials.tiktok,
        ],
      },
      {
        "@type": "BarOrPub",
        "@id": `${baseUrl}/bar#lounge`,
        name: restaurantInfo.barName,
        description: restaurantInfo.barDescription,
        url: `${baseUrl}/bar`,
        telephone: restaurantInfo.phone,
        hasMenu: `${baseUrl}/bar/menu`,
        image: `${baseUrl}/assets/branding/og-bar.jpg`,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${restaurantInfo.address.street} ${restaurantInfo.address.suite}`,
          addressLocality: restaurantInfo.address.city,
          addressRegion: restaurantInfo.address.province,
          postalCode: restaurantInfo.address.postalCode,
          addressCountry: "CA",
        },
        openingHoursSpecification: [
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
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: restaurantInfo.legalName,
        inLanguage: "en-CA",
      },
    ],
  };
}

export function generateBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  const baseUrl = restaurantInfo.baseUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function generateBarPageSchema() {
  const baseUrl = restaurantInfo.baseUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BarOrPub",
    "@id": `${baseUrl}/bar#lounge`,
    name: restaurantInfo.barName,
    description: restaurantInfo.barDescription,
    url: `${baseUrl}/bar`,
    telephone: restaurantInfo.phone,
    email: restaurantInfo.email,
    priceRange: "$$",
    acceptsReservations: "True",
    hasMenu: `${baseUrl}/bar/menu`,
    image: [
      `${baseUrl}/assets/branding/og-bar.jpg`,
      `${baseUrl}/assets/bar/tandur-bar-interior.webp`,
      `${baseUrl}/assets/bar/tandur-bartender.webp`,
      `${baseUrl}/assets/bar/royal-smoke-old-fashioned.webp`,
      `${baseUrl}/assets/bar/bombay-mango-margarita.webp`,
      `${baseUrl}/assets/bar/rose-silk-martini.webp`,
      `${baseUrl}/assets/bar/velvet-pistachio-martini.webp`,
      `${baseUrl}/assets/bar/tandur-bar-counter.webp`,
      `${baseUrl}/assets/bar/smoked-rose-martini.webp`,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${restaurantInfo.address.street} ${restaurantInfo.address.suite}`,
      addressLocality: restaurantInfo.address.city,
      addressRegion: restaurantInfo.address.province,
      postalCode: restaurantInfo.address.postalCode,
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: restaurantInfo.geo.latitude,
      longitude: restaurantInfo.geo.longitude,
    },
    openingHoursSpecification: [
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
    ],
    sameAs: [
      restaurantInfo.socials.instagram,
      restaurantInfo.socials.facebook,
      restaurantInfo.socials.tiktok,
    ],
  };
}

export function generateBarMenuSchema() {
  const baseUrl = restaurantInfo.baseUrl.replace(/\/$/, "");
  const onlyBarItems = barMenuItems.filter((item) => item.domain === "bar" && item.available !== false);

  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${baseUrl}/bar/menu#menu`,
    name: `${restaurantInfo.barName} Menu`,
    description:
      "Verified botanical cocktails, zero-proof spice mocktails, bar bites, spirits, whisky, draught beer, and wine at Tandùr Craft Bar & Lounge.",
    url: `${baseUrl}/bar/menu`,
    inLanguage: "en-CA",
    hasMenuSection: barCategories.map((cat) => ({
      "@type": "MenuSection",
      name: cat.label,
      description: cat.subtitle,
      hasMenuItem: onlyBarItems
        .filter((item) => item.category === cat.id)
        .map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          ...(item.description ? { description: item.description } : {}),
          offers: {
            "@type": "Offer",
            price: item.price.toFixed(2),
            priceCurrency: "CAD",
          },
        })),
    })),
  };
}
