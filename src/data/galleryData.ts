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
    image: "/assets/gallery/01_copy.jpg",
    aspect: "landscape",
    description: "An authentic spread of live clay-oven tikkas, stuffed Amritsari kulchas, and slow-cooked heritage curries in Oakville.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-2",
    title: "Clay Oven Tandoor in Action (Reel)",
    category: "Reels & Videos",
    image: "/assets/gallery/chicken_biryani_2.jpg",
    videoUrl: "/assets/videos/tandur_tv.mp4",
    isVideo: true,
    aspect: "portrait",
    description: "Watch our master chef bake layered Amritsari kulchas against 900°F live clay walls. Watch full reel on Instagram.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-3",
    title: "Charred Murgh Malai Skewers",
    category: "Tandoor Flame",
    image: "/assets/dishes/appetizers/PMJ06192.jpg",
    aspect: "portrait",
    description: "Charcoal-kissed chicken suprêmes marinated in cardamom cream, yogurt, and toasted white peppercorns.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-4",
    title: "Amritsari Stuffed Kulcha & Chana",
    category: "Dishes",
    image: "/assets/gallery/kulcha_offer_2.jpg",
    aspect: "landscape",
    description: "Hand-rolled layered flatbread blistered against red-hot clay walls, served with spicy Pindi chana and tamarind chutney.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-5",
    title: "Smoked Cocktail Pouring (Reel)",
    category: "Reels & Videos",
    image: "/assets/gallery/PMJ06247.jpg",
    videoUrl: "/assets/videos/tandur_tv.mp4",
    isVideo: true,
    aspect: "portrait",
    description: "The Royal Smoke Old Fashioned cloaked in live aromatic cedar wood smoke at the marble bar counter.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-6",
    title: "Botanical Mixology & Saffron Spritz",
    category: "Bar & Cocktails",
    image: "/assets/gallery/mocktail_1.jpg",
    aspect: "portrait",
    description: "Handcrafted cocktails and mocktails infused with Kashmiri saffron, green cardamom, fresh lime, and botanicals.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-7",
    title: "Live Hardwood Charcoal Flame",
    category: "Tandoor Flame",
    image: "/assets/gallery/PMJ06261.jpg",
    aspect: "landscape",
    description: "Spiced lamb kebabs and paneer skewers char-grilled on live embers in our open tandoor station.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-8",
    title: "Kesari Royale with 24K Gold Leaf",
    category: "Bar & Cocktails",
    image: "/assets/gallery/PMJ072548.jpg",
    aspect: "square",
    description: "Small-batch gin infused with saffron and elderflower, topped with Valdobbiadene prosecco and edible 24k gold.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-9",
    title: "Social Dining Moments @tandurkitchenandbar",
    category: "Atmosphere",
    image: "/assets/gallery/menu_social.jpg",
    aspect: "landscape",
    description: "Gather around the fire with family and friends. Shared platters and celebratory gatherings in Oakville.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-10",
    title: "Oakville Dining Room Ambiance",
    category: "Atmosphere",
    image: "/assets/gallery/PMJ07225.jpg",
    aspect: "landscape",
    description: "A serene, light-luxury sanctuary celebrating authentic subcontinental warmth and modern Canadian hospitality.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-11",
    title: "The Marble Cocktail Counter",
    category: "Bar & Cocktails",
    image: "/assets/gallery/PMJ06286.jpg",
    aspect: "landscape",
    description: "Late night craft cocktails, artisanal mocktails, and curated Niagara and international wines.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
  {
    id: "gal-12",
    title: "Clay Oven Butter Naan Craft",
    category: "Tandoor Flame",
    image: "/assets/gallery/PMJ06319.jpg",
    aspect: "portrait",
    description: "Hand-stretched leavened dough slapped onto glowing 900°F clay walls until bubbling and golden.",
    instagramUrl: "https://www.instagram.com/tandurkitchenandbar",
  },
];

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  review: string;
  rating: number;
  dish: string;
  source?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Diksha Wasal",
    location: "Oakville, ON (Google Review)",
    review:
      "Had a great experience at Tandur Kitchen in Oakville. I tried the kadhi paneer and dal makhni both were creamy, rich, and full of flavour. The chef’s special kulcha was a pleasant surprise, stuffed with cream and perfectly cooked. The masala onions on the side were absolutely amazing and elevated the whole meal. Our server was really nice, attentive, and helpful throughout. Overall, a delicious and satisfying dining experience. I’d definitely come back again.",
    rating: 5,
    dish: "Kadhi Paneer, Dal Makhani & Chef's Special Kulcha",
    source: "Google Verified Dine-in",
  },
  {
    id: "t2",
    name: "Sonam Jain",
    location: "Oakville, ON (Google Review)",
    review:
      "Great ambiance and excellent service by Lovepreet. We visited for our anniversary lunch and ordered the Dahi Ke Sholay, Paneer Lababdar, Pyaaz Kulcha, Dhaba Wali Dal, and Garlic Naan. Everything was delicious and full of flavor. A special mention for the kulcha, dabbewali dal—it was perfectly crispy, flavorful, and definitely one of the highlights of the meal. Overall, we had a wonderful dining experience and enjoyed celebrating our special day here.",
    rating: 5,
    dish: "Dahi Ke Sholay, Paneer Lababdar & Pyaaz Kulcha",
    source: "Google Verified Dine-in",
  },
  {
    id: "t3",
    name: "Gurpreet Singh",
    location: "Halton Region, ON (Google Review)",
    review:
      "Outstanding Amritsari Kulchas right here in Oakville! The blistered crispness of the crust, generous spiced potato and paneer stuffing, and authentic chole remind me of the legendary dhabas of Amritsar. The tandoori chicken tikka has that unmistakable smoky charcoal aroma that only a genuine 900°F clay oven delivers. Tandùr Kitchen & Bar is easily the best new dining destination in Halton.",
    rating: 5,
    dish: "Amritsari Kulchas & Tandoori Chicken Tikka",
    source: "Google Verified Dine-in",
  },
  {
    id: "t4",
    name: "Harman Preet",
    location: "Oakville, ON (Google Review)",
    review:
      "The hospitality, warmth, and food quality at Tandur Kitchen & Bar are remarkable. The butter chicken and garlic naan are rich and comforting, and their craft botanical cocktail and mocktail selection is unlike any Indian lounge in the GTA. Beautiful modern interiors and great vibes for an evening out.",
    rating: 5,
    dish: "Butter Chicken, Garlic Naan & Kesari Royale",
    source: "Google Verified Dine-in",
  },
];

