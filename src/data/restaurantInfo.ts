export interface OpeningHours {
  label: string;
  days: string[];
  opens: string;
  closes: string;
  display: string;
}

export interface PrivateSpaceInfo {
  id: "large-group" | "full-buyout";
  name: string;
  capacityLabel: string;
  minGuests: number;
  maxGuests: number;
  tagline: string;
  description: string;
  suitableFor: string[];
  image: string;
  features: string[];
}

export interface RestaurantInfo {
  name: string;
  legalName: string;
  barName: string;
  tagline: string;
  subTagline: string;
  description: string;
  shortDescription: string;
  barDescription: string;
  allergenNotice: string;
  responsibleDrinkingNotice: string;
  rating: {
    score: number;
    reviewCount: number;
    source: string;
  };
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
    tiktok: string;
    googleMaps: string;
    googleDirections: string;
    googleReview: string;
  };
  highlights: {
    icon: string;
    title: string;
    description: string;
  }[];
  cateringServices: {
    id: "drop-off" | "chafing-setup" | "full-service" | "live-tandoor";
    name: string;
    summary: string;
    recommendedFor: string;
    highlights: string[];
  }[];
  privateSpaces: PrivateSpaceInfo[];
}

export const restaurantInfo: RestaurantInfo = {
  name: "tandùr",
  legalName: "tandùr Kitchen & Bar",
  barName: "tandùr Bar & Lounge",
  tagline: "Kulcha • Tikka • Naan • Bar",
  subTagline: "Flavours Rooted in Heritage",
  description:
    "An elevated Indian dining and cocktail experience celebrating the ancient craft of the live tandoor clay oven, slow-cooked heritage spices, and Warm Canadian Indian Hospitality.",
  shortDescription:
    "Artisanal stuffed kulchas, smoky live charcoal tikkas, slow-dum biryanis, and botanical cocktails in Oakville, Ontario.",
  barDescription:
    "An intimate, candlelit Oakville cocktail lounge serving saffron and cardamom infusions, smoked Old Fashioneds, zero-proof botanical mocktails, spirits, wine, and bar small bites.",
  allergenNotice:
    "Please inform your server of any allergies. All food items may contain or come in contact with wheat, eggs, nuts or dairy.",
  responsibleDrinkingNotice:
    "Keep the spirits high and the decisions wise. Drink responsibly.",
  rating: {
    score: 4.8,
    reviewCount: 589,
    source: "Google Reviews",
  },
  story: {
    heading: "Flavours Rooted in Heritage",
    quote:
      "At tandùr, we believe food is more than just flavours. It is heritage, warmth, and shared moments around the fire.",
    paragraph1:
      "At tandùr, we honour the sacred art of the clay oven—where intense charcoal heat, hand-ground heritage spices, and culinary mastery unite. Each dish pays homage to timeless subcontinental culinary traditions while welcoming guests with Warm Canadian Indian Hospitality.",
    paragraph2:
      "Our signature Amritsari kulchas are hand-stretched, layered with spiced paneer and Yukon gold potatoes, and baked against blistering live clay walls until golden and flaking. Our tikkas and kebabs are marinated in small-batch yogurts and aromatic spices, then kissed by live charcoal flame for signature tenderness and deep aroma.",
    paragraph3:
      "From slow-simmered rich curries to handcrafted botanical cocktails infused with cardamom, saffron, and fresh citrus, tandùr invites you into an authentic sanctuary where warm hospitality meets uncompromising craft.",
    closingQuote:
      "Thank you for letting us welcome you to our clay oven, where every naan, kulcha, and tikka carries the spirit of tradition and the comfort of home. Come again, the tandúr is always warm, and our table is always ready for you.",
    chefTitle: "",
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
    longitude: -79.742,
  },
  phone: "+19055821253",
  phoneFormatted: "905-582-1253",
  email: "tanduroakville@gmail.com",
  cateringEmail: "tanduroakville@gmail.com",
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://tandurkitchenandbar.com",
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
    tiktok: "https://www.tiktok.com/@tandurkitchenandbar",
    googleMaps:
      "https://maps.google.com/?q=Tandur+Kitchen+and+Bar+2501+Third+Line+Unit+D4+Oakville+ON+L6M+5A9",
    googleDirections:
      "https://www.google.com/maps/dir/?api=1&destination=Tandur+Kitchen+and+Bar+2501+Third+Line+Unit+D4+Oakville+ON+L6M+5A9",
    googleReview: "https://g.page/r/CT8xARep2NPHEAE/review",
  },
  highlights: [
    {
      icon: "Flame",
      title: "Live Charcoal Tandoor",
      description:
        "Authentic clay ovens fired with natural hardwood charcoal producing unmatched smokiness and crisp blistered breads.",
    },
    {
      icon: "Sparkles",
      title: "Handcrafted Kulchas",
      description:
        "Signature Amritsari stuffed kulchas served with rich chole, tamarind chutney, and lachha onions.",
    },
    {
      icon: "Wine",
      title: "Botanical Cocktail Bar",
      description:
        "Bespoke mixology fusing Indian spices, saffron infusions, and premium spirits.",
    },
    {
      icon: "HeartHandshake",
      title: "Warm Canadian Indian Hospitality",
      description:
        "Gracious, attentive dining service designed for memorable gatherings and celebrations.",
    },
  ],
  cateringServices: [
    {
      id: "drop-off",
      name: "Drop-Off Catering",
      summary:
        "Freshly prepared tandoor platters, heritage mains, biryanis, and breads delivered warm and ready to serve.",
      recommendedFor: "Family dinners, office lunches, and intimate home celebrations.",
      highlights: [
        "Freshly cooked in our Oakville kitchen shortly before delivery",
        "Packed in insulated thermal containers with labelled dietary tags",
        "Includes mint chutney, tamarind chutney & sirka onions",
      ],
    },
    {
      id: "chafing-setup",
      name: "Chafing Dish Setup",
      summary:
        "Complete buffet arrangement with chafing dishes, warmers, and serving utensils arranged cleanly at your venue.",
      recommendedFor: "Milestone birthdays, corporate receptions, and community gatherings.",
      highlights: [
        "Full buffet warming setup and serving utensils arranged by our team",
        "Custom veg, non-veg, vegan, gluten-free & nut-free menu curation",
        "Optional zero-proof artisanal mocktail dispensers",
      ],
    },
    {
      id: "full-service",
      name: "Full-Service Catering",
      summary:
        "Dedicated service staff managing hospitality, buffet replenishment, plating, and post-event cleanup.",
      recommendedFor: "Weddings, engagement dinners, and executive corporate galas.",
      highlights: [
        "On-site hospitality servers overseeing pacing and guest dietary needs",
        "Coordinated multi-course appetizer, main, bread & dessert service",
        "Tailored tasting consultation with our culinary coordinators",
      ],
    },
    {
      id: "live-tandoor",
      name: "Live Tandoor Station",
      summary:
        "Our tandoor craftsmen prepare blistered naans, kulchas, and sizzling skewers fresh on-site for your guests.",
      recommendedFor: "Outdoor estate celebrations, sangeets, and signature culinary showcases.",
      highlights: [
        "Dedicated tandoor chef cooking fresh breads and skewers on-site",
        "Piping-hot stuffed kulchas, garlic naan & charcoal tikkas served to order",
        "Custom quote confirmed upon venue inspection & guest count",
      ],
    },
  ],
  privateSpaces: [
    {
      id: "large-group",
      name: "Large Group Booking",
      capacityLabel: "From 20 Guests",
      minGuests: 20,
      maxGuests: 49,
      tagline: "Reserved connected tables in our Oakville dining room & lounge starting from 20 guests",
      description:
        "Ideal for milestone birthdays, family gatherings, and corporate team lunches or dinners seated together from 20 guests upward in our open dining room and lounge.",
      suitableFor: ["Birthday Celebrations", "Anniversary Dinners", "Corporate Gatherings", "Family Celebrations"],
      image: "/assets/gallery/dining-curries-spread.webp",
      features: [
        "Large group bookings available starting from 20 guests",
        "Pre-arranged connected tables in our open dining room & lounge",
        "Family-style or curated multi-course menus with full dietary customization",
      ],
    },
    {
      id: "full-buyout",
      name: "Full Venue Buyout",
      capacityLabel: "50 – 80 Guests",
      minGuests: 50,
      maxGuests: 80,
      tagline: "Exclusive full-venue reservation covering the dining room and Bar & Lounge for 50 to 80 guests",
      description:
        "Complete exclusive venue buyout of our Oakville dining room and Bar & Lounge for 50 to 80 guests—tailored for weddings, sangeets, and corporate galas.",
      suitableFor: ["Wedding Receptions", "Sangeet Nights", "Corporate Galas", "Diwali Celebrations"],
      image: "/assets/gallery/PMJ072548.webp",
      features: [
        "Exclusive full-venue access across the Dining Room and Bar & Lounge (50–80 guests)",
        "Bespoke multi-course menus crafted with our culinary team",
        "Dedicated event coordinator & attentive floor service staff",
      ],
    },
  ],
};
