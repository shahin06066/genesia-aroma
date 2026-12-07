export type Concentration = "EDP" | "Extrait" | "EDT" | "Parfum Oil";

export type CategoryId = "mens" | "womens" | "oud" | "decants";

export type BottleSize = 30 | 50 | 100;

export interface BottlePalette {
  /** main liquid tone */
  liquid: string;
  /** deep liquid shadow tone */
  liquidDark: string;
  /** glass highlight tint */
  glass: string;
  cap: "gold" | "obsidian" | "bronze" | "champagne";
  /** ambient glow behind the bottle */
  glow: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  house: string;
  tagline: string;
  concentration: Concentration;
  categories: CategoryId[];
  bestSeller?: boolean;
  newArrival?: boolean;
  prices: Record<BottleSize, number>;
  compareAt?: Partial<Record<BottleSize, number>>;
  rating: number;
  reviewCount: number;
  notes: { top: string[]; heart: string[]; base: string[] };
  accords: Array<"oud" | "wood" | "amber" | "floral" | "citrus" | "spice" | "musk">;
  occasions: Array<"office" | "evening" | "wedding" | "everyday">;
  intensity: 1 | 2 | 3;
  palette: BottlePalette;
  story: string;
  longevity: string;
  sillage: string;
  /** short editorial line used on cards */
  mood: string;
}

export const SIZES: BottleSize[] = [30, 50, 100];

export const CATEGORIES: Array<{ id: CategoryId; label: string; blurb: string }> = [
  { id: "mens", label: "Men's Signature", blurb: "Structured, smoky, quietly confident" },
  { id: "womens", label: "Women's Luxe", blurb: "Florals with a velvet backbone" },
  { id: "oud", label: "Unisex Oud", blurb: "Resinous woods, shared equally" },
  { id: "decants", label: "Decants / Travel", blurb: "Try before you commit" },
];

export const products: Product[] = [
  {
    id: "p01",
    slug: "noir-oud-royale",
    name: "Noir Oud Royale",
    house: "Genesia Signature",
    tagline: "Cambodian oud wrapped in black amber",
    concentration: "Extrait",
    categories: ["oud", "mens"],
    bestSeller: true,
    prices: { 30: 2450, 50: 3750, 100: 5900 },
    compareAt: { 100: 6800 },
    rating: 4.9,
    reviewCount: 412,
    notes: {
      top: ["Saffron", "Black Pepper", "Bergamot Rind"],
      heart: ["Cambodian Oud", "Damask Rose", "Patchouli"],
      base: ["Black Amber", "Sandalwood", "Leather"],
    },
    accords: ["oud", "wood", "amber", "spice"],
    occasions: ["evening", "wedding"],
    intensity: 3,
    palette: {
      liquid: "#3a1a10",
      liquidDark: "#150705",
      glass: "#d4af37",
      cap: "gold",
      glow: "#8c3a12",
    },
    story:
      "A cathedral of resins. Saffron lifts first, then the oud arrives with the slow authority of a door opening on candlelight. Reserved for evenings that deserve to be remembered.",
    longevity: "10–14 hours",
    sillage: "Heavy",
    mood: "Midnight ceremony",
  },
  {
    id: "p02",
    slug: "velvet-ambre-27",
    name: "Velvet Ambre 27",
    house: "Genesia Signature",
    tagline: "Amber, tonka and a whisper of smoke",
    concentration: "EDP",
    categories: ["womens", "mens"],
    bestSeller: true,
    prices: { 30: 1950, 50: 2850, 100: 4450 },
    rating: 4.8,
    reviewCount: 368,
    notes: {
      top: ["Bergamot", "Pink Pepper"],
      heart: ["Amber Accord", "Orange Blossom", "Orris"],
      base: ["Tonka Bean", "Vanilla Bourbon", "Cedar"],
    },
    accords: ["amber", "floral", "musk", "spice"],
    occasions: ["evening", "wedding", "office"],
    intensity: 2,
    palette: {
      liquid: "#7a4318",
      liquidDark: "#3a1c08",
      glass: "#e8cd7d",
      cap: "champagne",
      glow: "#c87d32",
    },
    story:
      "The 27th trial, and the only one worth keeping. A golden amber thinned with orris so it never turns heavy — warmth that sits close to the skin like a silk lining.",
    longevity: "8–10 hours",
    sillage: "Moderate",
    mood: "Golden hour",
  },
  {
    id: "p03",
    slug: "saffron-reverie",
    name: "Saffron Reverie",
    house: "Maison Genesia",
    tagline: "Spiced saffron over creamy woods",
    concentration: "Extrait",
    categories: ["oud", "mens"],
    prices: { 30: 2650, 50: 3950, 100: 6250 },
    rating: 4.9,
    reviewCount: 214,
    notes: {
      top: ["Saffron", "Cardamom", "Blood Orange"],
      heart: ["Rose Absolute", "Clove", "Oud"],
      base: ["Cashmere Wood", "Ambergris", "Vetiver"],
    },
    accords: ["spice", "oud", "wood", "amber"],
    occasions: ["evening", "wedding"],
    intensity: 3,
    palette: {
      liquid: "#8a2f0e",
      liquidDark: "#3d1105",
      glass: "#d4af37",
      cap: "gold",
      glow: "#b5471a",
    },
    story:
      "Saffron threads steeped until the air itself turns golden. A spice-forward extrait for the person who walks into a room already knowing they own it.",
    longevity: "12+ hours",
    sillage: "Heavy",
    mood: "Warm opulence",
  },
  {
    id: "p04",
    slug: "emerald-fig",
    name: "Emerald Fig",
    house: "Genesia Atelier",
    tagline: "Green fig leaf, moss and cool vetiver",
    concentration: "EDP",
    categories: ["womens", "mens"],
    newArrival: true,
    prices: { 30: 1750, 50: 2550, 100: 3950 },
    rating: 4.7,
    reviewCount: 156,
    notes: {
      top: ["Fig Leaf", "Green Mandarin", "Galbanum"],
      heart: ["Fig Milk", "Jasmine Sambac", "Violet Leaf"],
      base: ["Oakmoss", "Vetiver", "White Musk"],
    },
    accords: ["wood", "musk", "floral", "citrus"],
    occasions: ["office", "everyday"],
    intensity: 1,
    palette: {
      liquid: "#1d4a34",
      liquidDark: "#0b2419",
      glass: "#9fd6b8",
      cap: "bronze",
      glow: "#11382d",
    },
    story:
      "A garden after rain, shaded by fig trees. Green, dewy and deliberately understated — the scent equivalent of impeccable linen.",
    longevity: "6–8 hours",
    sillage: "Soft",
    mood: "Quiet green",
  },
  {
    id: "p05",
    slug: "rose-taif-nocturne",
    name: "Rose Taif Nocturne",
    house: "Maison Genesia",
    tagline: "Taif rose, incense and dark honey",
    concentration: "EDP",
    categories: ["womens"],
    bestSeller: true,
    prices: { 30: 2150, 50: 3150, 100: 4850 },
    rating: 4.8,
    reviewCount: 301,
    notes: {
      top: ["Taif Rose", "Litchi", "Pink Pepper"],
      heart: ["Incense", "Peony", "Honey"],
      base: ["Oud", "Benzoin", "Grey Amber"],
    },
    accords: ["floral", "amber", "oud", "spice"],
    occasions: ["evening", "wedding"],
    intensity: 2,
    palette: {
      liquid: "#7d1832",
      liquidDark: "#31060f",
      glass: "#e6b9c4",
      cap: "gold",
      glow: "#5c0f24",
    },
    story:
      "Rose picked before sunrise in the Taif hills, carried into a room lit by incense. Romantic without ever becoming sweet.",
    longevity: "9–11 hours",
    sillage: "Moderate–heavy",
    mood: "Romantic noir",
  },
  {
    id: "p06",
    slug: "golden-santal",
    name: "Golden Santal",
    house: "Genesia Signature",
    tagline: "Milky sandalwood and warm spice",
    concentration: "EDP",
    categories: ["mens", "womens"],
    prices: { 30: 1850, 50: 2750, 100: 4250 },
    rating: 4.7,
    reviewCount: 189,
    notes: {
      top: ["Cardamom", "Nutmeg", "Orange"],
      heart: ["Mysore Sandalwood", "Iris", "Cedar"],
      base: ["Tonka", "Amberwood", "Skin Musk"],
    },
    accords: ["wood", "musk", "spice", "amber"],
    occasions: ["office", "everyday", "evening"],
    intensity: 2,
    palette: {
      liquid: "#a87a3c",
      liquidDark: "#523618",
      glass: "#f0dda2",
      cap: "champagne",
      glow: "#8a6224",
    },
    story:
      "Sandalwood the way it should be — creamy, dry, endlessly wearable. The bottle people finish and quietly reorder.",
    longevity: "7–9 hours",
    sillage: "Moderate",
    mood: "Second skin",
  },
  {
    id: "p07",
    slug: "aqua-gentleman",
    name: "Aqua Gentleman",
    house: "Genesia Atelier",
    tagline: "Sea salt, bergamot and clean cedar",
    concentration: "EDT",
    categories: ["mens"],
    newArrival: true,
    prices: { 30: 1450, 50: 2150, 100: 3250 },
    rating: 4.6,
    reviewCount: 248,
    notes: {
      top: ["Sicilian Bergamot", "Sea Salt", "Grapefruit"],
      heart: ["Lavender", "Sage", "Mineral Accord"],
      base: ["Cedar", "Ambergris", "Vetiver"],
    },
    accords: ["citrus", "wood", "musk"],
    occasions: ["everyday", "office"],
    intensity: 1,
    palette: {
      liquid: "#1c3d5c",
      liquidDark: "#0a1a29",
      glass: "#a8cbe0",
      cap: "bronze",
      glow: "#1b3a52",
    },
    story:
      "Bangladesh summer, solved. An effervescent citrus opening that dries down into clean cedar — engineered for 34°C and a full workday.",
    longevity: "5–7 hours",
    sillage: "Soft",
    mood: "Cool clarity",
  },
  {
    id: "p08",
    slug: "smoked-leather-intense",
    name: "Smoked Leather Intense",
    house: "Maison Genesia",
    tagline: "Birch tar, suede and dark tobacco",
    concentration: "Extrait",
    categories: ["mens", "oud"],
    prices: { 30: 2350, 50: 3550, 100: 5450 },
    rating: 4.8,
    reviewCount: 173,
    notes: {
      top: ["Birch Tar", "Rum Accord", "Clove"],
      heart: ["Suede", "Tobacco Leaf", "Immortelle"],
      base: ["Oak", "Castoreum", "Vanilla Absolute"],
    },
    accords: ["wood", "spice", "amber", "oud"],
    occasions: ["evening"],
    intensity: 3,
    palette: {
      liquid: "#4a2a12",
      liquidDark: "#1c0e05",
      glass: "#d0a86a",
      cap: "obsidian",
      glow: "#6b3a12",
    },
    story:
      "A library of leather bindings, a glass of dark spirit, tobacco curling in low light. Uncompromising — and that is precisely the point.",
    longevity: "12+ hours",
    sillage: "Heavy",
    mood: "After-hours",
  },
  {
    id: "p09",
    slug: "vanilla-bourbon-prive",
    name: "Vanilla Bourbon Privé",
    house: "Genesia Signature",
    tagline: "Madagascar vanilla, benzoin, soft woods",
    concentration: "EDP",
    categories: ["womens", "mens"],
    bestSeller: true,
    prices: { 30: 2050, 50: 2950, 100: 4550 },
    rating: 4.9,
    reviewCount: 356,
    notes: {
      top: ["Bourbon Vanilla", "Bitter Almond"],
      heart: ["Benzoin", "Tonka", "Orange Blossom"],
      base: ["Sandalwood", "Musk", "Cocoa"],
    },
    accords: ["amber", "musk", "wood"],
    occasions: ["evening", "wedding", "everyday"],
    intensity: 2,
    palette: {
      liquid: "#b08850",
      liquidDark: "#5a3f1c",
      glass: "#f4e6bf",
      cap: "gold",
      glow: "#9c7434",
    },
    story:
      "Vanilla, but grown up — resinous, slightly bitter, never dessert. The compliment magnet of the house, and the easiest gift in the collection.",
    longevity: "8–10 hours",
    sillage: "Moderate",
    mood: "Soft power",
  },
  {
    id: "p10",
    slug: "citrus-elixir",
    name: "Citrus Élixir",
    house: "Genesia Atelier",
    tagline: "Blood orange, neroli and white musk",
    concentration: "EDP",
    categories: ["womens", "mens"],
    prices: { 30: 1650, 50: 2450, 100: 3650 },
    rating: 4.6,
    reviewCount: 142,
    notes: {
      top: ["Blood Orange", "Yuzu", "Petitgrain"],
      heart: ["Neroli", "Green Tea", "Freesia"],
      base: ["White Musk", "Blonde Woods", "Ambrette"],
    },
    accords: ["citrus", "floral", "musk"],
    occasions: ["everyday", "office"],
    intensity: 1,
    palette: {
      liquid: "#b45a10",
      liquidDark: "#4d2305",
      glass: "#f7c98a",
      cap: "champagne",
      glow: "#a25210",
    },
    story:
      "Sunlight in a bottle. Sparkling blood orange over a soft musk base — the fragrance for a morning that starts well and stays that way.",
    longevity: "5–7 hours",
    sillage: "Soft",
    mood: "Bright lift",
  },
  {
    id: "p11",
    slug: "iris-couture",
    name: "Iris Couture",
    house: "Maison Genesia",
    tagline: "Powdered iris, violet and cold suede",
    concentration: "Extrait",
    categories: ["womens"],
    newArrival: true,
    prices: { 30: 2550, 50: 3850, 100: 5850 },
    rating: 4.8,
    reviewCount: 97,
    notes: {
      top: ["Bergamot", "Violet Leaf", "Aldehydes"],
      heart: ["Iris Pallida", "Orris Butter", "Heliotrope"],
      base: ["Suede", "Musk", "Cedar"],
    },
    accords: ["floral", "musk", "wood"],
    occasions: ["office", "evening"],
    intensity: 2,
    palette: {
      liquid: "#6c6a86",
      liquidDark: "#2a2a3a",
      glass: "#d8d4ea",
      cap: "obsidian",
      glow: "#3a3852",
    },
    story:
      "Iris so cold it feels like pressed powder on marble. Haute couture in scent form — restrained, expensive, impossible to place.",
    longevity: "9–11 hours",
    sillage: "Moderate",
    mood: "Cool couture",
  },
  {
    id: "p12",
    slug: "discovery-decant-set",
    name: "The Discovery Set",
    house: "Genesia Atelier",
    tagline: "Five 10ml decants — find your signature",
    concentration: "Parfum Oil",
    categories: ["decants"],
    bestSeller: true,
    prices: { 30: 1250, 50: 1250, 100: 1250 },
    rating: 4.9,
    reviewCount: 508,
    notes: {
      top: ["Saffron", "Bergamot", "Blood Orange"],
      heart: ["Oud", "Rose", "Iris"],
      base: ["Amber", "Sandalwood", "Musk"],
    },
    accords: ["oud", "amber", "floral", "citrus", "wood"],
    occasions: ["everyday"],
    intensity: 2,
    palette: {
      liquid: "#5a3a18",
      liquidDark: "#22140a",
      glass: "#d4af37",
      cap: "gold",
      glow: "#7a5220",
    },
    story:
      "Five sprayers, five houses within the house. Live with each for a week before you commit to a full bottle — the way serious collectors actually shop.",
    longevity: "6+ hours",
    sillage: "Varies",
    mood: "The curated trial",
  },
];

export const getAllProductSlugs = () => products.map((p) => p.slug);

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const getProductById = (id: string) => products.find((p) => p.id === id);

export const startingPrice = (p: Product) => Math.min(...Object.values(p.prices));

export const categoryProducts = (id: CategoryId | "all" | "best") => {
  if (id === "all") return products;
  if (id === "best") return products.filter((p) => p.bestSeller);
  return products.filter((p) => p.categories.includes(id));
};
