import type { Product } from "./products";
import { products } from "./products";

export const BRAND = {
  name: "Genesia Aroma",
  tagline: "Essence of Timeless Luxury",
  community: "27K+",
  recommended: "100%",
  whatsapp: "+880 1761-154124",
  whatsappRaw: "8801761154124",
  facebook: "https://www.facebook.com/GenesiaAroma",
  instagram: "https://www.instagram.com/genesiaaroma",
  address: "Sreepur, Gazipur, Bangladesh 1744",
  email: "hello@genesiaaroma.com",
  hours: "Sat – Thu · 10:00 – 21:00",
  freeDeliveryOver: 3000,
} as const;

export const waLink = (message: string) =>
  `https://wa.me/${BRAND.whatsappRaw}?text=${encodeURIComponent(message)}`;

export interface District {
  name: string;
  zone: "dhaka" | "metro" | "outside";
  charge: number;
}

export const DISTRICTS: District[] = [
  { name: "Dhaka", zone: "dhaka", charge: 70 },
  { name: "Gazipur", zone: "dhaka", charge: 70 },
  { name: "Narayanganj", zone: "dhaka", charge: 80 },
  { name: "Narsingdi", zone: "dhaka", charge: 90 },
  { name: "Manikganj", zone: "dhaka", charge: 90 },
  { name: "Munshiganj", zone: "dhaka", charge: 90 },
  { name: "Tangail", zone: "metro", charge: 110 },
  { name: "Kishoreganj", zone: "metro", charge: 110 },
  { name: "Chattogram", zone: "metro", charge: 120 },
  { name: "Cumilla", zone: "metro", charge: 120 },
  { name: "Sylhet", zone: "metro", charge: 130 },
  { name: "Khulna", zone: "outside", charge: 130 },
  { name: "Rajshahi", zone: "outside", charge: 130 },
  { name: "Barishal", zone: "outside", charge: 140 },
  { name: "Rangpur", zone: "outside", charge: 140 },
  { name: "Mymensingh", zone: "metro", charge: 110 },
  { name: "Bogura", zone: "outside", charge: 130 },
  { name: "Jashore", zone: "outside", charge: 140 },
  { name: "Cox's Bazar", zone: "outside", charge: 150 },
  { name: "Dinajpur", zone: "outside", charge: 150 },
];

export const AREAS: Record<string, string[]> = {
  Dhaka: ["Gulshan", "Banani", "Dhanmondi", "Uttara", "Mirpur", "Mohammadpur", "Bashundhara R/A", "Motijheel", "Old Dhaka", "Badda"],
  Gazipur: ["Sreepur", "Board Bazar", "Tongi", "Joydebpur", "Kaliakair", "Kapasia", "Konabari"],
  Chattogram: ["Nasirabad", "Khulshi", "Agrabad", "Pahartali", "Halishahar", "GEC Circle"],
  Sylhet: ["Zindabazar", "Subid Bazar", "Uposhohor", "Ambarkhana", "Shibganj"],
  Narayanganj: ["Chashara", "Fatullah", "Siddhirganj", "Rupganj"],
};

export const DEFAULT_AREAS = ["Sadar", "Pouroshova", "Other Area"];

export type AccordId = "oud" | "wood" | "amber" | "floral" | "citrus" | "spice" | "musk";

export interface ScentNote {
  id: AccordId;
  label: string;
  family: string;
  description: string;
  swatch: string;
  glow: string;
  intensity: string;
  examples: string[];
}

export const SCENT_NOTES: ScentNote[] = [
  {
    id: "wood",
    label: "Wood",
    family: "Woody",
    description:
      "Sandalwood, cedar and vetiver — the architectural spine of the collection. Dry, refined, endlessly wearable.",
    swatch: "#6b4a2c",
    glow: "#c08a4e",
    intensity: "88%",
    examples: ["Golden Santal", "Smoked Leather", "Emerald Fig"],
  },
  {
    id: "oud",
    label: "Oud",
    family: "Resinous",
    description:
      "Cambodian and Assam oud aged in darkness. Meditative, smoky, and unmistakably precious — never loud, always remembered.",
    swatch: "#3d1a0e",
    glow: "#b5471a",
    intensity: "96%",
    examples: ["Noir Oud Royale", "Saffron Reverie"],
  },
  {
    id: "amber",
    label: "Amber",
    family: "Oriental",
    description:
      "Golden resins, tonka and benzoin. A warm halo that reads as skin rather than perfume, best worn after sunset.",
    swatch: "#c87d32",
    glow: "#e3b25b",
    intensity: "76%",
    examples: ["Velvet Ambre 27", "Vanilla Bourbon Privé"],
  },
  {
    id: "floral",
    label: "Floral",
    family: "Taif Rose & Iris",
    description:
      "Taif rose, orris butter and jasmine sambac in high concentration — opulent but never cloying, always a little nocturnal.",
    swatch: "#8d2a44",
    glow: "#d97c96",
    intensity: "82%",
    examples: ["Rose Taif Nocturne", "Iris Couture"],
  },
  {
    id: "citrus",
    label: "Fresh Citrus",
    family: "Hesperidic",
    description:
      "Sicilian bergamot, yuzu and sea salt calibrated for Bangladesh humidity — bright openings that dry down clean.",
    swatch: "#c9a227",
    glow: "#f2dc8a",
    intensity: "64%",
    examples: ["Citrus Élixir", "Aqua Gentleman"],
  },
  {
    id: "spice",
    label: "Saffron & Spice",
    family: "Aromatic",
    description:
      "Saffron threads, cardamom and pink pepper. An ignition note that gives the extraits their unmistakable opening snap.",
    swatch: "#a2371a",
    glow: "#e07a3c",
    intensity: "71%",
    examples: ["Saffron Reverie", "Noir Oud Royale"],
  },
];

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: 5 | 4;
  product: string;
  date: string;
  body: string;
  initials: string;
  verified: boolean;
  tier: "Loyal Collector" | "Verified Buyer" | "First Order";
}

export const REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Tanvir Rahman",
    location: "Gulshan, Dhaka",
    rating: 5,
    product: "Noir Oud Royale",
    date: "Nov 2026",
    initials: "TR",
    verified: true,
    tier: "Loyal Collector",
    body:
      "I have worn Creed and Tom Ford for years. Noir Oud Royale sits in the same room as them — the saffron opening is genuinely world class, and it lasts from a morning wedding until dinner. Delivery to Gulshan took one day.",
  },
  {
    id: "r2",
    name: "Nusrat Jahan",
    location: "Banani, Dhaka",
    rating: 5,
    product: "Rose Taif Nocturne",
    date: "Nov 2026",
    initials: "NJ",
    verified: true,
    tier: "Verified Buyer",
    body:
      "Ordered as an Eid gift and ended up keeping it. The rose is real rose, not syrup. Three people asked me about it at a single dinner — that has never happened with any perfume before.",
  },
  {
    id: "r3",
    name: "Ashiqur Zaman",
    location: "Sreepur, Gazipur",
    rating: 5,
    product: "The Discovery Set",
    date: "Oct 2026",
    initials: "AZ",
    verified: true,
    tier: "First Order",
    body:
      "Bought the discovery set to test before spending on a full bottle. Genuinely useful — five sprays, two weeks, an actual decision. The packaging alone felt like a BD 5,000 product.",
  },
  {
    id: "r4",
    name: "Farhana Akter",
    location: "Uttara, Dhaka",
    rating: 5,
    product: "Velvet Ambre 27",
    date: "Oct 2026",
    initials: "FA",
    verified: true,
    tier: "Verified Buyer",
    body:
      "Cash on delivery, verified the bottle at the door, paid the courier. No anxiety, no advance payment. That level of trust is rare in online fragrance shopping here.",
  },
  {
    id: "r5",
    name: "Rakibul Hasan",
    location: "Nasirabad, Chattogram",
    rating: 5,
    product: "Smoked Leather Intense",
    date: "Sep 2026",
    initials: "RH",
    verified: true,
    tier: "Loyal Collector",
    body:
      "Sourced from Chattogram in 48 hours. Two sprays on a kurta and it survived a full day plus an evening. For an extrait at this price it is honestly underpriced.",
  },
  {
    id: "r6",
    name: "Mehjabin Chowdhury",
    location: "Zindabazar, Sylhet",
    rating: 5,
    product: "Iris Couture",
    date: "Sep 2026",
    initials: "MC",
    verified: true,
    tier: "Verified Buyer",
    body:
      "Iris Couture is quiet, expensive and impossible to place — exactly what I wanted for the office. The team helped me choose over WhatsApp in about ten minutes.",
  },
];

export const ratingBreakdown = [
  { stars: 5, pct: 94 },
  { stars: 4, pct: 5 },
  { stars: 3, pct: 1 },
  { stars: 2, pct: 0 },
  { stars: 1, pct: 0 },
];

/* ───────────────────────── Fragrance Finder ───────────────────────── */

export interface QuizOption {
  id: string;
  label: string;
  caption: string;
  glyph: string;
}

export interface QuizStep {
  id: "occasion" | "mood" | "intensity";
  index: number;
  eyebrow: string;
  question: string;
  helper: string;
  options: QuizOption[];
}

export const QUIZ_STEPS: QuizStep[] = [
  {
    id: "occasion",
    index: 1,
    eyebrow: "Chapter I",
    question: "Where will it be worn?",
    helper: "Occasion decides sillage before scent does.",
    options: [
      { id: "office", label: "The Office", caption: "Boardrooms, daylight, close quarters", glyph: "briefcase" },
      { id: "evening", label: "Evening Out", caption: "Dinners, rooftops after 8pm", glyph: "moon" },
      { id: "wedding", label: "Weddings & Events", caption: "Sarees, sherwanis, long celebrations", glyph: "sparkles" },
      { id: "everyday", label: "Everyday", caption: "University, errands, daily ritual", glyph: "sun" },
    ],
  },
  {
    id: "mood",
    index: 2,
    eyebrow: "Chapter II",
    question: "Which mood is yours?",
    helper: "Be honest — this is the one that matters.",
    options: [
      { id: "bold", label: "Bold & Magnetic", caption: "I want the room to turn", glyph: "flame" },
      { id: "romantic", label: "Soft & Romantic", caption: "Warm, intimate, close to skin", glyph: "heart" },
      { id: "grounded", label: "Calm & Grounded", caption: "Woods, quiet confidence", glyph: "leaf" },
      { id: "bright", label: "Bright & Energetic", caption: "Fresh, lifted, awake", glyph: "zap" },
    ],
  },
  {
    id: "intensity",
    index: 3,
    eyebrow: "Chapter III",
    question: "How loudly should it speak?",
    helper: "Intensity is a dial, not a verdict.",
    options: [
      { id: "subtle", label: "A Whisper", caption: "Only for those who lean in", glyph: "feather" },
      { id: "balanced", label: "Balanced", caption: "An arm's length of presence", glyph: "waves" },
      { id: "beast", label: "Unapologetic", caption: "Trail through the corridor", glyph: "crown" },
    ],
  },
];

export const MOOD_ACCORDS: Record<string, AccordId[]> = {
  bold: ["oud", "spice", "amber"],
  romantic: ["floral", "amber", "musk"],
  grounded: ["wood", "musk", "oud"],
  bright: ["citrus", "floral", "musk"],
};

export const INTENSITY_TARGET: Record<string, 1 | 2 | 3> = {
  subtle: 1,
  balanced: 2,
  beast: 3,
};

export interface QuizAnswers {
  occasion?: string;
  mood?: string;
  intensity?: string;
}

export function recommendProducts(answers: QuizAnswers, count = 1): Product[] {
  const scored = products.map((p) => {
    let score = p.rating * 1.4;
    if (answers.occasion && p.occasions.includes(answers.occasion as Product["occasions"][number])) {
      score += 30;
    } else if (answers.occasion === "everyday" && p.intensity === 1) {
      score += 10;
    }
    if (answers.mood) {
      const wanted = MOOD_ACCORDS[answers.mood] ?? [];
      const matched = p.accords.filter((a) => wanted.includes(a)).length;
      score += matched * 9;
    }
    if (answers.intensity) {
      const target = INTENSITY_TARGET[answers.intensity];
      score += Math.max(0, 12 - Math.abs(p.intensity - target) * 11);
    }
    if (p.bestSeller) score += 3;
    return { p, score };
  });
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((s) => s.p);
}

export function matchPercentage(answers: QuizAnswers, p: Product): number {
  let score = 62;
  if (answers.occasion && p.occasions.includes(answers.occasion as Product["occasions"][number])) score += 12;
  if (answers.mood) {
    const wanted = MOOD_ACCORDS[answers.mood] ?? [];
    score += p.accords.filter((a) => wanted.includes(a)).length * 5;
  }
  if (answers.intensity) {
    score += Math.max(0, 9 - Math.abs(p.intensity - INTENSITY_TARGET[answers.intensity]) * 6);
  }
  return Math.min(99, Math.round(score));
}
