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
  // DISHES (4 signature dishes: Sizzling Tikka, Speciality Kulcha, Dum Biryani, Flavourful Curries — live motion reels)
  // ========================
  {
    id: "gal-dish-1",
    title: "Sizzling Tikka",
    category: "Dishes",
    image: "/assets/gallery/dish-tikkas-poster.webp",
    videoUrl: "/assets/videos/dish-tikkas.mp4",
    isVideo: true,
    aspect: "square",
    description:
      "Charcoal-marinated tikkas pulled piping hot from our glowing clay tandoor onto cast iron.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-dish-2",
    title: "Speciality Kulcha",
    category: "Dishes",
    image: "/assets/gallery/dish-kulcha-poster.webp",
    videoUrl: "/assets/videos/dish-kulcha.mp4",
    isVideo: true,
    aspect: "square",
    description:
      "Flaky hand-stretched stuffed Amritsari kulcha blistered in our clay oven, served hot with Pindi chana and chutneys.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-dish-3",
    title: "Dum Biryani",
    category: "Dishes",
    image: "/assets/gallery/dish-biryani-poster.webp",
    videoUrl: "/assets/videos/dish-biryani.mp4",
    isVideo: true,
    aspect: "square",
    description:
      "Fragrant long-grain basmati slow-cooked under sealed dum with saffron and aromatics, served with raita and salan.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-dish-4",
    title: "Flavourful Curries",
    category: "Dishes",
    image: "/assets/gallery/dish-curries-poster.webp",
    videoUrl: "/assets/videos/dish-curries.mp4",
    isVideo: true,
    aspect: "square",
    description:
      "Velvety copper-pot heritage curries slow-simmered daily with vine-ripened tomatoes, cream, and whole roasted spices.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },

  // ========================
  // BAR & COCKTAILS (5 Bar & Cocktail visuals)
  // ========================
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
    title: "Smoked Cocktail Beneath the Glow",
    category: "Bar & Cocktails",
    image: "/assets/bar/smoked-rose-martini.webp",
    aspect: "portrait",
    description:
      "Rose & lychee cocktail crowned with drifting aromatic smoke at Tandùr Bar & Kitchen.",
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
    title: "Tap Station & Brass Barware",
    category: "Bar & Cocktails",
    image: "/assets/bar/draft-tap-tools.webp",
    aspect: "landscape",
    description:
      "Gold shakers, Hawthorne strainers, jiggers, and tap signage gleaming along the counter.",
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
      "Inside our Oakville dining room & bar: live clay-oven skewers, blistered breads, and evening pours.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-reel-2",
    title: "Charcoal Clay-Oven Skewers (Reel)",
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
  // ATMOSPHERE (5 Oakville interior & hospitality moments)
  // ========================
  {
    id: "gal-atm-1",
    title: "Oakville Dining Tables & Cane Finish",
    category: "Atmosphere",
    image: "/assets/gallery/dining-curries-spread.webp",
    aspect: "landscape",
    description:
      "Warm rattan chairs, marble tabletops, and brass-handled copper handis welcoming Oakville families & groups.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-atm-3",
    title: "Hospitality Beneath the Neon Arch",
    category: "Atmosphere",
    image: "/assets/bar/tandur-bartender.webp",
    aspect: "portrait",
    description:
      "Evening cocktail service set beneath warm hanging lights inside Tandùr Bar & Kitchen.",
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
