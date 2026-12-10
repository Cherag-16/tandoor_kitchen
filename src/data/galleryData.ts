export interface GalleryItem {
  id: string;
  title: string;
  category: "Dishes" | "Tandoor Flame" | "Bar & Cocktails" | "Reels & Videos" | "Atmosphere";
  image: string;
  videoUrl?: string;
  isVideo?: boolean;
  aspect: "portrait" | "landscape" | "square";
  description: string;
  instagramUrl?: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-1",
    title: "The Grand Royal Feast",
    category: "Dishes",
    image: "/assets/gallery/01_copy.webp",
    aspect: "landscape",
    description:
      "An authentic spread of copper-pot Murg Dum Biryani, charred tandoori chicken, hand-minced seekh kebabs, and Hariyali paneer tikka.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-2",
    title: "Tandùr Culinary Showcase (Reel)",
    category: "Reels & Videos",
    image: "/assets/gallery/chicken_biryani_2.webp",
    videoUrl: "/assets/videos/tandur_tv_optimized.mp4",
    isVideo: true,
    aspect: "portrait",
    description:
      "Inside our Oakville kitchen: live clay-oven skewers, blistered breads, and cocktail table pours.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-3",
    title: "Paneer Tikka on Slate",
    category: "Tandoor Flame",
    image: "/assets/gallery/PMJ06253.webp",
    aspect: "landscape",
    description:
      "Charcoal-kissed cottage cheese cubes marinated in spiced curd with fire-blistered bell peppers and mint chutney.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-4",
    title: "Amritsari Stuffed Kulcha & Chole",
    category: "Dishes",
    image: "/assets/gallery/kulcha_offer_2.webp",
    aspect: "portrait",
    description:
      "Flaky hand-stretched layered kulcha blistered in the clay oven, served with spiced Pindi chana, raita, and chutneys.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-5",
    title: "Botanical Highball Pour",
    category: "Bar & Cocktails",
    image: "/assets/gallery/mocktail_1.webp",
    aspect: "portrait",
    description:
      "Handcrafted mocktails and botanical cocktails built over crystal ice with fresh lime and aromatic house spices.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-6",
    title: "Signature Cocktail & Dining Menu",
    category: "Bar & Cocktails",
    image: "/assets/gallery/menu_social.webp",
    aspect: "portrait",
    description:
      "Sunlit aperitif pairings beside our printed culinary guide at Tandùr Kitchen & Bar in Oakville.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-7",
    title: "Charcoal Skewer & Mint Chutney",
    category: "Tandoor Flame",
    image: "/assets/gallery/PMJ06261.webp",
    aspect: "portrait",
    description:
      "Succulent spiced skewers finished over glowing hardwood charcoal and plated with fresh garden mint emulsion.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-8",
    title: "Mixed Grill Trio Spread",
    category: "Tandoor Flame",
    image: "/assets/gallery/PMJ072548.webp",
    aspect: "portrait",
    description:
      "Char-grilled tandoori chicken legs, hand-minced mutton seekh kebabs, and malai paneer tikka skewers.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-9",
    title: "Steaming Copper-Pot Dum Biryani",
    category: "Atmosphere",
    image: "/assets/gallery/PMJ07225.webp",
    aspect: "portrait",
    description:
      "Slow-cooked saffron basmati rice and tender spiced chicken served steaming from the copper handi.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-10",
    title: "Chicken Tikka at the Table",
    category: "Atmosphere",
    image: "/assets/gallery/PMJ06247.webp",
    aspect: "portrait",
    description:
      "Overnight-marinated boneless chicken tikka served with lachha onions and herb chutney in our rattan-accented dining room.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-11",
    title: "Hariyali Paneer Skewer",
    category: "Dishes",
    image: "/assets/gallery/PMJ06286.webp",
    aspect: "portrait",
    description:
      "Cottage cheese marinated with crushed garden mint and coriander, served with spiced masala onion rings.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-12",
    title: "Chef's Finishing Touch: Chicken 65",
    category: "Dishes",
    image: "/assets/gallery/PMJ06319.webp",
    aspect: "portrait",
    description:
      "Crisp spiced chicken tossed with curry leaves and garlic, finished tableside with fresh coriander.",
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
