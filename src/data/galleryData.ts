export interface GalleryItem {
  id: string;
  title: string;
  category: "Dishes" | "Bar & Cocktails" | "Reels & Videos" | "Atmosphere";
  image: string;
  videoUrl?: string;
  isVideo?: boolean;
  aspect: "portrait" | "landscape" | "square";
  description: string;
  instagramUrl?: string;
}

export const galleryItems: GalleryItem[] = [
  // ========================
  // DISHES (6 curated dishes -> clean 2+1+1 / 1+1+2 grid)
  // ========================
  {
    id: "gal-dish-1",
    title: "The Grand Royal Feast",
    category: "Dishes",
    image: "/assets/gallery/01_copy.webp",
    aspect: "landscape",
    description:
      "An authentic Oakville table of copper-pot Murg Dum Biryani, charred tandoori chicken legs, Hariyali paneer tikka, and house-made Paan Ice Cream.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-dish-2",
    title: "Sizzling Paneer Tikka Skillet",
    category: "Dishes",
    image: "/assets/gallery/paneer-tikka-sizzler.webp",
    aspect: "portrait",
    description:
      "Golden tandoor-roasted cottage cheese cubes served smoking on cast iron with spiced red onions and fresh lime.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-dish-3",
    title: "Charcoal Chicken Tikka Platter",
    category: "Dishes",
    image: "/assets/gallery/chicken-tikka-sizzler.webp",
    aspect: "portrait",
    description:
      "Boneless chicken overnight-marinated in strained yogurt and Kashmiri spices, flame-seared on cast iron.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-dish-4",
    title: "Amritsari Stuffed Kulcha & Chole",
    category: "Dishes",
    image: "/assets/gallery/kulcha_offer_2.webp",
    aspect: "portrait",
    description:
      "Flaky hand-stretched layered kulcha blistered in the clay oven, served with spiced Pindi chana, raita, and chutneys.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-dish-5",
    title: "Copper-Handi Subz Dum Biryani",
    category: "Dishes",
    image: "/assets/gallery/veg-biryani-handi.webp",
    aspect: "portrait",
    description:
      "Fragrant long-grain basmati slow-cooked with saffron and seasonal vegetables, served with house raita and salan.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-dish-6",
    title: "Chef's Finishing Touch: Chicken 65",
    category: "Dishes",
    image: "/assets/gallery/PMJ06319.webp",
    aspect: "landscape",
    description:
      "Crisp spiced chicken tossed with curry leaves and garlic, finished tableside with a fresh squeeze of lime.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },

  // ========================
  // BAR & COCKTAILS (6 Craft Bar visuals)
  // ========================
  {
    id: "gal-bar-1",
    title: "Tandùr Craft Bar & Illuminated Shelves",
    category: "Bar & Cocktails",
    image: "/assets/bar/tandur-bar-interior.webp",
    aspect: "landscape",
    description:
      "Inside the Oakville lounge: warm Edison canopy, illuminated liquor shelves, glowing chef crest, and lit marble counter.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-bar-2",
    title: "Royal Smoke Old Fashioned",
    category: "Bar & Cocktails",
    image: "/assets/bar/royal-smoke-old-fashioned.webp",
    aspect: "portrait",
    description:
      "Aged Crown Royal stirred with cinnamon, bitters, clove, and tableside wood smoke over cut crystal ice.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-bar-3",
    title: "Tajin-Rimmed Bombay Mango Margarita",
    category: "Bar & Cocktails",
    image: "/assets/bar/mango-chili-tajin-pour.webp",
    aspect: "portrait",
    description:
      "Fresh cocktail finishing behind our counter as smoky chili Tajin kisses the Bombay Mango Margarita glass.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-bar-4",
    title: "Smoked Craft Martini Beneath the Glow",
    category: "Bar & Cocktails",
    image: "/assets/bar/smoked-rose-martini.webp",
    aspect: "portrait",
    description:
      "Rose & lychee craft cocktail crowned with drifting aromatic smoke in front of our lit bottle shelves.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-bar-5",
    title: "Chilled Draught Pour Beneath the Crest",
    category: "Bar & Cocktails",
    image: "/assets/bar/draught-beer-pint.webp",
    aspect: "portrait",
    description:
      "Fresh draught beer pulled straight from the chrome tap beneath the glowing tandùr crest.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-bar-6",
    title: "Craft Tap Station & Brass Barware",
    category: "Bar & Cocktails",
    image: "/assets/bar/draft-tap-tools.webp",
    aspect: "landscape",
    description:
      "Gold shakers, Hawthorne strainers, jiggers, and illuminated tap signage gleaming behind the bar counter.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },

  // ========================
  // REELS & VIDEOS (3 optimized compressed reels)
  // ========================
  {
    id: "gal-reel-1",
    title: "Tandùr Culinary & Bar Showcase (Reel)",
    category: "Reels & Videos",
    image: "/assets/gallery/chicken_biryani_2.webp",
    videoUrl: "/assets/videos/tandur_tv_optimized.mp4",
    isVideo: true,
    aspect: "landscape",
    description:
      "Inside our Oakville kitchen & bar: live clay-oven skewers, blistered breads, and evening table pours.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-reel-2",
    title: "900°F Charcoal Clay-Oven Skewers (Reel)",
    category: "Reels & Videos",
    image: "/assets/gallery/tandur_tv_2_poster.webp",
    videoUrl: "/assets/videos/tandur_tv_2_optimized.mp4",
    isVideo: true,
    aspect: "portrait",
    description:
      "Live pulls straight from our glowing charcoal tandoor as marinated skewers emerge blistered and juicy.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-reel-3",
    title: "Steaming Dum Handi Biryani (Reel)",
    category: "Reels & Videos",
    image: "/assets/gallery/biryani_reel_poster.webp",
    videoUrl: "/assets/videos/biryani_reel_optimized.mp4",
    isVideo: true,
    aspect: "portrait",
    description:
      "Unsealing fragrant saffron Subz & Murg Dum Biryani cauldrons for dine-in service in Oakville.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },

  // ========================
  // ATMOSPHERE (6 Oakville interior & hospitality moments)
  // ========================
  {
    id: "gal-atm-1",
    title: "Oakville Dining Tables & Cane Seating",
    category: "Atmosphere",
    image: "/assets/gallery/dining-curries-spread.webp",
    aspect: "landscape",
    description:
      "Warm rattan chairs, marble tabletops, and brass-handled copper handis welcoming Oakville families & groups.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-atm-2",
    title: "Warm Edison Glow & Bar Seating",
    category: "Atmosphere",
    image: "/assets/bar/tandur-bar-counter.webp",
    aspect: "portrait",
    description:
      "Intimate amber LED counter lighting and cozy evening seating inside Tandùr Craft Bar & Lounge.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-atm-3",
    title: "Hospitality Beneath the Neon Arch",
    category: "Atmosphere",
    image: "/assets/bar/tandur-bartender.webp",
    aspect: "portrait",
    description:
      "Evening cocktail service set beneath warm hanging lights and our illuminated tandùr crest.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-atm-4",
    title: "Printed Broadsheet & Aperitif",
    category: "Atmosphere",
    image: "/assets/gallery/menu_social.webp",
    aspect: "portrait",
    description:
      "Sunlit table styling featuring our embossed tandùr menu book, brass cutlery, and rosemary citrus glass.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-atm-5",
    title: "Steaming Copper-Pot Service",
    category: "Atmosphere",
    image: "/assets/gallery/PMJ07225.webp",
    aspect: "portrait",
    description:
      "Aromatic saffron rice brought tableside piping hot in traditional hammered metalwork.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-atm-6",
    title: "Charcoal Mixed Grill Presentation",
    category: "Atmosphere",
    image: "/assets/gallery/PMJ072548.webp",
    aspect: "landscape",
    description:
      "Tabletop presentation of tandoori legs, seekh kebabs, and fresh house chutneys for group dining.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
];

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  review: string;
  rating: number;
  breakdown?: string;
  dish: string;
  source?: string;
}

// Verified verbatim reviews preserved from local Google review records (restaurantguru_details.txt)
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Diksha Wasal",
    location: "Oakville, ON • Dine-In Dinner",
    review:
      "Had a great experience at Tandur Kitchen in Oakville. I tried the kadhi paneer and dal makhni both were creamy, rich, and full of flavour. The chef’s special kulcha was a pleasant surprise, stuffed with cream and perfectly cooked. The masala onions on the side were absolutely amazing and elevated the whole meal. Our server was really nice, attentive, and helpful throughout. Overall, a delicious and satisfying dining experience. I’d definitely come back again.",
    rating: 5,
    breakdown: "Food 5 • Service 5 • Atmosphere 5",
    dish: "Kadhi Paneer, Dal Makhani & Chef's Special Kulcha",
    source: "Google Review",
  },
  {
    id: "t2",
    name: "Sonam Jain",
    location: "Oakville, ON • Anniversary Lunch",
    review:
      "Great ambiance and excellent service by Lovepreet. We visited for our anniversary lunch and ordered the Dahi Ke Sholay, Paneer Lababdar, Pyaaz Kulcha, Dhaba Wali Dal, and Garlic Naan. Everything was delicious and full of flavor. The only minor issue was that the naan was a bit soft and doughy on the inside, whereas we personally prefer it thinner and crispier. A special mention for the kulcha, dabbewali dal—it was perfectly crispy, flavorful, and definitely one of the highlights of the meal. Overall, we had a wonderful dining experience and enjoyed celebrating our special day here.",
    rating: 5,
    breakdown: "Food 4 • Service 5 • Atmosphere 5",
    dish: "Dahi Ke Sholay, Paneer Lababdar & Pyaaz Kulcha",
    source: "Google Review",
  },
];
