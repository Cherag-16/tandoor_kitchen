import { restaurantInfo } from "@/data/restaurantInfo";

export function generateRestaurantSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": "https://tandurkitchen.ca/#restaurant",
    name: restaurantInfo.legalName,
    alternateName: ["tandùr", "Tandur Kitchen", "Tandur Oakville"],
    description: restaurantInfo.description,
    url: restaurantInfo.baseUrl,
    telephone: restaurantInfo.phone,
    email: restaurantInfo.email,
    servesCuisine: ["Indian", "Tandoori", "Punjabi", "Contemporary Indian", "Cocktails"],
    priceRange: "$$",
    menu: `${restaurantInfo.baseUrl}/#menu-book`,
    acceptsReservations: "True",
    image: [
      `${restaurantInfo.baseUrl}/assets/branding/tandur_logo_square.jpg`,
      `${restaurantInfo.baseUrl}/assets/dishes/appetizers/PMJ06192.jpg`,
      `${restaurantInfo.baseUrl}/assets/dishes/appetizers/PMJ06193.jpg`,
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
