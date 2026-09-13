export interface OpeningHours {
  label: string;
  days: string[];
  opens: string;
  closes: string;
  display: string;
}

export interface RestaurantInfo {
  name: string;
  legalName: string;
  tagline: string;
  subTagline: string;
  description: string;
  shortDescription: string;
  story: {
    heading: string;
    quote: string;
    paragraph1: string;
    paragraph2: string;
    paragraph3: string;
    closingQuote: string;
    chefTitle: string;
  };
  address: {
    street: string;
    suite: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
    formatted: string;
    neighborhood: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  phone: string;
  phoneFormatted: string;
  email: string;
  cateringEmail: string;
  baseUrl: string;
  hours: OpeningHours[];
  socials: {
    instagram: string;
    facebook: string;
    tiktok: string;
    googleMaps: string;
    googleDirections: string;
    openTable?: string;
  };
  highlights: {
    icon: string;
    title: string;
    description: string;
  }[];
}

export const restaurantInfo: RestaurantInfo = {
  name: "tandùr",
  legalName: "tandùr Kitchen & Bar",
  tagline: "Kulcha • Tikka • Naan • Bar",
  subTagline: "Flavours Rooted in Heritage",
  description:
    "An elevated Indian dining and cocktail experience celebrating the ancient craft of the live tandoor clay oven, slow-cooked heritage spices, and warm Canadian hospitality.",
  shortDescription:
    "Artisanal stuffed kulchas, smoky live charcoal tikkas, slow-dum biryanis, and botanical craft cocktails in Oakville, Ontario.",
  story: {
    heading: "Flavours Rooted in Heritage",
    quote:
      "At tandùr, we believe food is more than just flavours. It is heritage, warmth, and shared moments around the fire.",
    paragraph1:
      "At tandùr, we honour the sacred art of the clay oven—where intense charcoal heat, hand-ground heritage spices, and culinary mastery unite. Each dish pays homage to timeless subcontinental culinary traditions while welcoming guests with the warmth of modern Canadian hospitality.",
    paragraph2:
      "Our signature Amritsari kulchas are hand-stretched, layered with spiced paneer and Yukon gold potatoes, and baked against blistering live clay walls until golden and flaking. Our tikkas and kebabs are marinated in small-batch yogurts and aromatic spices, then kissed by live charcoal flame for signature tenderness and deep aroma.",
    paragraph3:
      "From slow-simmered rich curries to handcrafted botanical cocktails infused with cardamom, saffron, and fresh citrus, tandùr invites you into an authentic sanctuary where warm hospitality meets uncompromising craft.",
    closingQuote:
      "Thank you for letting us welcome you to our clay oven, where every naan, kulcha, and tikka carries the spirit of tradition and the comfort of home. Come again, the tandúr is always warm, and our table is always ready for you.",
    chefTitle: "Master Tandoor Craftsman & Culinary Team",
  },
  address: {
    street: "2501 Third Line",
    suite: "Unit # D4",
    city: "Oakville",
    province: "ON",
    postalCode: "L6M 5A9",
    country: "Canada",
    formatted: "2501 Third Line Unit # D4, Oakville, ON L6M 5A9, Canada",
    neighborhood: "Oakville / Halton Region",
  },
  geo: {
    latitude: 43.4357,
    longitude: -79.7420,
  },
  phone: "+19055821253",
  phoneFormatted: "+1 (905) 582-1253",
  email: "reservations@tandurkitchenandbar.ca",
  cateringEmail: "events@tandurkitchenandbar.ca",
  baseUrl: "https://tandurkitchen.ca",
  hours: [
    {
      label: "Monday – Sunday",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "12:00",
      closes: "22:00",
      display: "Daily: 12:00 PM – 10:00 PM",
    },
    {
      label: "Lunch & Dinner Dine-In",
      days: ["Daily"],
      opens: "12:00",
      closes: "22:00",
      display: "12:00 PM – 10:00 PM",
    },
    {
      label: "Evening Cocktail Bar & Lounge",
      days: ["Daily"],
      opens: "12:00",
      closes: "22:00",
      display: "12:00 PM – 10:00 PM",
    },
  ],
  socials: {
    instagram: "https://www.instagram.com/tandurkitchenandbar",
    facebook: "https://www.facebook.com/tandurkitchenandbar",
    tiktok: "https://www.tiktok.com/@tandurkitchenandbar",
    googleMaps: "https://maps.google.com/?q=Tandur+Kitchen+and+Bar+2501+Third+Line+Unit+D4+Oakville+ON+L6M+5A9",
    googleDirections: "https://www.google.com/maps/dir/?api=1&destination=Tandur+Kitchen+and+Bar+2501+Third+Line+Unit+D4+Oakville+ON+L6M+5A9",
  },
  highlights: [
    {
      icon: "Flame",
      title: "Live Charcoal Tandoor",
      description: "Authentic clay ovens fired to 900°F producing unmatched smokiness and crisp blistered breads.",
    },
    {
      icon: "Sparkles",
      title: "Handcrafted Kulchas",
      description: "Signature Amritsari stuffed kulchas served with rich chole, tamarind chutney, and lachha onions.",
    },
    {
      icon: "Wine",
      title: "Botanical Cocktail Bar",
      description: "Bespoke mixology fusing Indian spices, saffron infusions, and premium spirits.",
    },
    {
      icon: "HeartHandshake",
      title: "Warm Canadian Hospitality",
      description: "Gracious, attentive dining service designed for memorable gatherings and celebrations.",
    },
  ],
};
