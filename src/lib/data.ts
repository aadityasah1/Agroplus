import { Route } from "next";

import { Category, Product } from "@/lib/types";

export const indiaCities = [
  "Bengaluru",
  "Mumbai",
  "Delhi",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Kolkata",
  "Ahmedabad"
] as const;

export const categories: Array<{
  name: Category;
  subtitle: string;
  href: Route;
  accent: string;
  emoji: string;
}> = [
  {
    name: "Fruits",
    subtitle: "Seasonal sweetness, orchard fresh.",
    href: "/shop?category=Fruits",
    accent: "from-orange-200 via-amber-100 to-white",
    emoji: "🥭"
  },
  {
    name: "Vegetables",
    subtitle: "Morning harvest, crisp and nutrient rich.",
    href: "/shop?category=Vegetables",
    accent: "from-lime-200 via-emerald-100 to-white",
    emoji: "🥦"
  },
  {
    name: "Grains",
    subtitle: "Staples sourced from trusted growers.",
    href: "/shop?category=Grains",
    accent: "from-yellow-200 via-stone-100 to-white",
    emoji: "🌾"
  },
  {
    name: "Dairy",
    subtitle: "Chilled essentials from nearby farms.",
    href: "/shop?category=Dairy",
    accent: "from-sky-200 via-cyan-100 to-white",
    emoji: "🥛"
  },
  {
    name: "Spices",
    subtitle: "Aromatic pantry stars from Indian estates.",
    href: "/shop?category=Spices",
    accent: "from-rose-200 via-orange-100 to-white",
    emoji: "🌶️"
  }
];

export const banners = [
  {
    id: "b1",
    eyebrow: "This week on AgroPlus",
    title: "Farm-fresh groceries delivered in as little as 90 minutes",
    description: "Save up to 25% on summer mangoes, leafy greens, and stone-ground staples.",
    ctaLabel: "Shop offers",
    href: "/shop" as Route,
    image: "/images/banner-1.png",
    accent: "from-amber-900/60 via-orange-900/40 to-emerald-900/50"
  },
  {
    id: "b2",
    eyebrow: "Harvest spotlight",
    title: "Direct from Bihar and Nashik growers to your kitchen",
    description: "Trace every order back to the farmer and enjoy transparent, fair pricing.",
    ctaLabel: "Explore fresh arrivals",
    href: "/shop?sort=popularity" as Route,
    image: "/images/banner-2.png",
    accent: "from-emerald-950/65 via-green-900/45 to-teal-900/50"
  },
  {
    id: "b3",
    eyebrow: "Premium pantry",
    title: "Organic essentials for everyday Indian cooking",
    description: "Curated grains, dairy, and spices chosen for quality, freshness, and taste.",
    ctaLabel: "Browse organic",
    href: "/shop?organic=organic" as Route,
    image: "/images/banner-3.png",
    accent: "from-amber-950/65 via-orange-900/45 to-red-900/40"
  }
];

export const products: Product[] = [
  {
    id: "alphonso-mango",
    slug: "alphonso-mango",
    name: "Alphonso Mango",
    category: "Fruits",
    price: 80,
    rating: 4.8,
    reviews: 184,
    popularity: 98,
    unit: "kg",
    quantityLabel: "1 kg",
    stock: 38,
    shortDescription: "Handpicked Ratnagiri Alphonso mangoes with rich aroma.",
    description:
      "Naturally ripened Alphonso mangoes harvested at peak sweetness. Packed the same day with cushioned handling to preserve texture and fragrance.",
    organic: true,
    cityAvailability: ["Mumbai", "Pune", "Bengaluru", "Delhi"],
    farmer: {
      id: "farmer-sanjay",
      name: "Sanjay Patil",
      location: "Ratnagiri, Maharashtra",
      farmName: "Patil Orchard Estate"
    },
    tags: ["Seasonal", "Sweet", "Best Seller"],
    image: {
      accent: "from-amber-300 via-orange-200 to-yellow-100",
      glow: "bg-orange-400/20",
      label: "Orchard Gold",
      src: "/images/product-mango.png"
    }
  },
  {
    id: "banana-yelakki",
    slug: "banana-yelakki",
    name: "Yelakki Banana",
    category: "Fruits",
    price: 62,
    rating: 4.6,
    reviews: 96,
    popularity: 84,
    unit: "kg",
    quantityLabel: "1 kg",
    stock: 54,
    shortDescription: "Small fragrant bananas popular across South India.",
    description:
      "Creamy, naturally sweet Yelakki bananas that are ideal for breakfast bowls, pooja thalis, and school snacks.",
    organic: false,
    cityAvailability: ["Bengaluru", "Chennai", "Hyderabad", "Pune"],
    farmer: {
      id: "farmer-sanjay",
      name: "Lakshmi Narayanappa",
      location: "Mysuru, Karnataka",
      farmName: "Patil Orchard Estate"
    },
    tags: ["Everyday", "Family Pack"],
    image: {
      accent: "from-yellow-200 via-lime-100 to-white",
      glow: "bg-yellow-300/25",
      label: "Breakfast Ready",
      src: "/images/product-banana.png"
    }
  },
  {
    id: "tomato-hybrid",
    slug: "tomato-hybrid",
    name: "Tomato",
    category: "Vegetables",
    price: 25,
    rating: 4.4,
    reviews: 132,
    popularity: 90,
    unit: "kg",
    quantityLabel: "1 kg",
    stock: 18,
    shortDescription: "Bright red tomatoes perfect for curries and salads.",
    description:
      "Freshly sorted tomatoes with balanced acidity and juiciness, sourced from open-field farms and packed within hours of grading.",
    organic: false,
    cityAvailability: ["Mumbai", "Delhi", "Hyderabad", "Kolkata", "Bengaluru"],
    farmer: {
      id: "farmer-ramesh",
      name: "Ramesh Yadav",
      location: "Bihar Sharif, Bihar",
      farmName: "Yadav Fresh Fields"
    },
    tags: ["Daily Use", "Kitchen Staple"],
    image: {
      accent: "from-rose-300 via-red-200 to-white",
      glow: "bg-red-300/20",
      label: "Juicy Pick",
      src: "/images/product-tomato.png"
    }
  },
  {
    id: "onion-nashik",
    slug: "onion-nashik",
    name: "Nashik Onion",
    category: "Vegetables",
    price: 30,
    rating: 4.5,
    reviews: 110,
    popularity: 88,
    unit: "kg",
    quantityLabel: "1 kg",
    stock: 24,
    shortDescription: "Firm red onions with excellent shelf life.",
    description:
      "Kitchen-grade Nashik onions selected for storage quality, flavor depth, and consistent size for efficient prep.",
    organic: false,
    cityAvailability: ["Mumbai", "Pune", "Delhi", "Ahmedabad"],
    farmer: {
      id: "farmer-ramesh",
      name: "Priyanka Jagtap",
      location: "Nashik, Maharashtra",
      farmName: "Yadav Fresh Fields"
    },
    tags: ["Staple", "Value Buy"],
    image: {
      accent: "from-fuchsia-200 via-rose-100 to-white",
      glow: "bg-fuchsia-300/20",
      label: "Daily Essential",
      src: "/images/product-onion.png"
    }
  },
  {
    id: "spinach-leafy",
    slug: "spinach-leafy",
    name: "Baby Spinach",
    category: "Vegetables",
    price: 28,
    rating: 4.7,
    reviews: 74,
    popularity: 72,
    unit: "pack",
    quantityLabel: "250 g",
    stock: 9,
    shortDescription: "Tender spinach leaves washed and ready to cook.",
    description:
      "Leafy greens harvested before sunrise for crispness and packed in breathable sleeves to retain freshness longer.",
    organic: true,
    cityAvailability: ["Bengaluru", "Mumbai", "Chennai"],
    farmer: {
      id: "farmer-ramesh",
      name: "Harpreet Kaur",
      location: "Ludhiana, Punjab",
      farmName: "Yadav Fresh Fields"
    },
    tags: ["Organic", "Fresh Arrival"],
    image: {
      accent: "from-emerald-300 via-lime-200 to-white",
      glow: "bg-emerald-300/20",
      label: "Morning Harvest",
      src: "/images/product-spinach.png"
    }
  },
  {
    id: "sona-masoori-rice",
    slug: "sona-masoori-rice",
    name: "Sona Masoori Rice",
    category: "Grains",
    price: 60,
    rating: 4.9,
    reviews: 260,
    popularity: 95,
    unit: "kg",
    quantityLabel: "1 kg",
    stock: 72,
    shortDescription: "Lightweight premium rice for daily meals.",
    description:
      "Single-origin Sona Masoori rice with a clean finish and fluffy texture, ideal for steamed rice, pulao, and tiffin meals.",
    organic: true,
    cityAvailability: ["Bengaluru", "Hyderabad", "Chennai", "Pune", "Mumbai"],
    farmer: {
      id: "farmer-madhavi",
      name: "Madhavi Reddy",
      location: "Nizamabad, Telangana",
      farmName: "Reddy Grain Collective"
    },
    tags: ["Top Rated", "Organic"],
    image: {
      accent: "from-stone-200 via-yellow-100 to-white",
      glow: "bg-stone-300/25",
      label: "Pantry Star",
      src: "/images/product-rice.png"
    }
  },
  {
    id: "whole-wheat",
    slug: "whole-wheat",
    name: "Sharbati Wheat",
    category: "Grains",
    price: 40,
    rating: 4.5,
    reviews: 143,
    popularity: 79,
    unit: "kg",
    quantityLabel: "1 kg",
    stock: 66,
    shortDescription: "Naturally sweet wheat grains for soft rotis.",
    description:
      "Stone-cleaned Sharbati wheat known for its golden hue and high water absorption, making it ideal for chapatis and parathas.",
    organic: false,
    cityAvailability: ["Delhi", "Mumbai", "Ahmedabad", "Kolkata"],
    farmer: {
      id: "farmer-madhavi",
      name: "Devendra Singh",
      location: "Sehore, Madhya Pradesh",
      farmName: "Reddy Grain Collective"
    },
    tags: ["Family Staple", "North India"],
    image: {
      accent: "from-amber-200 via-yellow-100 to-white",
      glow: "bg-amber-300/20",
      label: "Roti Favourite",
      src: "/images/product-wheat.png"
    }
  },
  {
    id: "cow-milk",
    slug: "cow-milk",
    name: "Farm Cow Milk",
    category: "Dairy",
    price: 55,
    rating: 4.7,
    reviews: 190,
    popularity: 92,
    unit: "litre",
    quantityLabel: "1 litre",
    stock: 27,
    shortDescription: "Chilled full-cream milk from grass-fed cows.",
    description:
      "Pasteurized the same morning and cold-chained through delivery to keep taste, nutrition, and freshness intact.",
    organic: false,
    cityAvailability: ["Bengaluru", "Mumbai", "Pune", "Delhi", "Chennai"],
    farmer: {
      id: "farmer-ramesh",
      name: "Asha Ben",
      location: "Anand, Gujarat",
      farmName: "Yadav Fresh Fields"
    },
    tags: ["Chilled", "Protein Rich"],
    image: {
      accent: "from-sky-200 via-cyan-100 to-white",
      glow: "bg-sky-300/20",
      label: "Morning Dairy",
      src: "/images/product-milk.png"
    }
  },
  {
    id: "paneer-block",
    slug: "paneer-block",
    name: "Fresh Paneer",
    category: "Dairy",
    price: 95,
    rating: 4.8,
    reviews: 121,
    popularity: 86,
    unit: "pack",
    quantityLabel: "200 g",
    stock: 11,
    shortDescription: "Soft, high-protein paneer made from fresh milk.",
    description:
      "Pressed in small batches for a tender bite and clean dairy flavor. Great for gravies, tikka, and quick bhurji.",
    organic: true,
    cityAvailability: ["Delhi", "Mumbai", "Pune", "Bengaluru"],
    farmer: {
      id: "farmer-ramesh",
      name: "Manpreet Singh",
      location: "Patiala, Punjab",
      farmName: "Yadav Fresh Fields"
    },
    tags: ["Protein", "Chef Pick"],
    image: {
      accent: "from-slate-100 via-white to-emerald-50",
      glow: "bg-emerald-200/20",
      label: "Kitchen Ready",
      src: "/images/product-paneer.png"
    }
  },
  {
    id: "turmeric-fingers",
    slug: "turmeric-fingers",
    name: "Salem Turmeric",
    category: "Spices",
    price: 48,
    rating: 4.6,
    reviews: 67,
    popularity: 69,
    unit: "pack",
    quantityLabel: "200 g",
    stock: 16,
    shortDescription: "Sun-dried turmeric fingers ground for strong color.",
    description:
      "Bold aroma, deep golden tone, and high curcumin character from carefully dried Salem turmeric roots.",
    organic: true,
    cityAvailability: ["Chennai", "Bengaluru", "Hyderabad", "Mumbai"],
    farmer: {
      id: "farmer-madhavi",
      name: "Velmurugan",
      location: "Salem, Tamil Nadu",
      farmName: "Reddy Grain Collective"
    },
    tags: ["Organic", "Immunity"],
    image: {
      accent: "from-yellow-300 via-orange-100 to-white",
      glow: "bg-yellow-300/20",
      label: "Golden Spice",
      src: "/images/product-turmeric.png"
    }
  },
  {
    id: "red-chilli-powder",
    slug: "red-chilli-powder",
    name: "Guntur Red Chilli Powder",
    category: "Spices",
    price: 72,
    rating: 4.7,
    reviews: 88,
    popularity: 75,
    unit: "pack",
    quantityLabel: "250 g",
    stock: 21,
    shortDescription: "Vibrant chilli powder with balanced heat.",
    description:
      "Stone-milled Guntur chillies with bright color and a rounded spice profile suited for curries, tadkas, and marinades.",
    organic: false,
    cityAvailability: ["Hyderabad", "Bengaluru", "Chennai", "Delhi"],
    farmer: {
      id: "farmer-madhavi",
      name: "Anitha Rao",
      location: "Guntur, Andhra Pradesh",
      farmName: "Reddy Grain Collective"
    },
    tags: ["Bold Flavor", "Pantry"],
    image: {
      accent: "from-red-300 via-orange-200 to-white",
      glow: "bg-red-400/20",
      label: "Bold Heat",
      src: "/images/product-chilli.png"
    }
  }
];
