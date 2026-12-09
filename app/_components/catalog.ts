import { type Slot } from "./ProductImage";

export type Category =
  | "Outerwear"
  | "Knitwear & Tops"
  | "Tailoring"
  | "Trousers & Skirts"
  | "Shoes";

export type Product = {
  slug: string;
  name: string;
  color: string;
  price: number;
  category: Category;
  slot: Slot;
  col: number;
  isNew?: boolean;
};

type RawProduct = Omit<Product, "slug">;

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const categories: Category[] = [
  "Outerwear",
  "Knitwear & Tops",
  "Tailoring",
  "Trousers & Skirts",
  "Shoes",
];

/* Each product maps to its own transparent image via imageSrc(slot, col). */
const raw: RawProduct[] = [
  // Tops (row 1)
  { name: "Corduroy jacket", color: "Tobacco", price: 260, category: "Outerwear", slot: "top", col: 0, isNew: true },
  { name: "Bouclé jacket", color: "Rose", price: 240, category: "Outerwear", slot: "top", col: 1, isNew: true },
  { name: "Tailored blazer", color: "Dusty blue", price: 240, category: "Tailoring", slot: "top", col: 2, isNew: true },
  { name: "Cashmere cardigan", color: "Butter", price: 360, category: "Knitwear & Tops", slot: "top", col: 3, isNew: true },
  { name: "Cable crewneck", color: "Ecru", price: 240, category: "Knitwear & Tops", slot: "top", col: 4 },
  { name: "Suede overshirt", color: "Olive", price: 220, category: "Outerwear", slot: "top", col: 5, isNew: true },
  { name: "Poplin shirt", color: "Sky blue", price: 120, category: "Knitwear & Tops", slot: "top", col: 6, isNew: true },
  { name: "Striped shirt", color: "Blue stripe", price: 130, category: "Knitwear & Tops", slot: "top", col: 7 },
  { name: "Check blazer", color: "Houndstooth", price: 280, category: "Tailoring", slot: "top", col: 8, isNew: true },
  { name: "Ivory blazer", color: "Ivory", price: 270, category: "Tailoring", slot: "top", col: 9 },
  { name: "Oxford shirt", color: "White", price: 110, category: "Knitwear & Tops", slot: "top", col: 10 },

  // Bottoms (row 2)
  { name: "Cigarette trousers", color: "Black", price: 195, category: "Trousers & Skirts", slot: "bottom", col: 0 },
  { name: "Satin midi skirt", color: "Sky", price: 240, category: "Trousers & Skirts", slot: "bottom", col: 1, isNew: true },
  { name: "Fluid wide trousers", color: "Taupe", price: 210, category: "Trousers & Skirts", slot: "bottom", col: 2, isNew: true },
  { name: "Olive trousers", color: "Petrol", price: 185, category: "Trousers & Skirts", slot: "bottom", col: 3 },
  { name: "Ecru wide trousers", color: "Ecru", price: 160, category: "Trousers & Skirts", slot: "bottom", col: 4 },
  { name: "Pleated trousers", color: "Grey", price: 195, category: "Trousers & Skirts", slot: "bottom", col: 5, isNew: true },
  { name: "Cargo trousers", color: "Khaki", price: 170, category: "Trousers & Skirts", slot: "bottom", col: 6, isNew: true },
  { name: "Cotton chinos", color: "Stone", price: 140, category: "Trousers & Skirts", slot: "bottom", col: 7 },
  { name: "Denim trousers", color: "Indigo", price: 150, category: "Trousers & Skirts", slot: "bottom", col: 8 },
  { name: "Slim jeans", color: "Washed blue", price: 160, category: "Trousers & Skirts", slot: "bottom", col: 9, isNew: true },
  { name: "Navy trousers", color: "Navy", price: 185, category: "Trousers & Skirts", slot: "bottom", col: 10 },
  { name: "Pinstripe trousers", color: "Charcoal", price: 200, category: "Trousers & Skirts", slot: "bottom", col: 11, isNew: true },

  // Shoes (row 3)
  { name: "Patent loafer", color: "Black", price: 180, category: "Shoes", slot: "shoe", col: 0 },
  { name: "Burgundy loafer", color: "Burgundy", price: 180, category: "Shoes", slot: "shoe", col: 1 },
  { name: "Ballet flat", color: "Ivory", price: 290, category: "Shoes", slot: "shoe", col: 2, isNew: true },
  { name: "Kitten slingback", color: "Tan", price: 290, category: "Shoes", slot: "shoe", col: 3, isNew: true },
  { name: "Polished derby", color: "Black", price: 260, category: "Shoes", slot: "shoe", col: 4 },
  { name: "Satin mule", color: "Cream", price: 260, category: "Shoes", slot: "shoe", col: 5, isNew: true },
  { name: "Leather boots", color: "Brown", price: 320, category: "Shoes", slot: "shoe", col: 6, isNew: true },
  { name: "Chelsea boots", color: "Black", price: 300, category: "Shoes", slot: "shoe", col: 7 },
  { name: "Suede runners", color: "Grey", price: 190, category: "Shoes", slot: "shoe", col: 8, isNew: true },
  { name: "Canvas sneakers", color: "White", price: 150, category: "Shoes", slot: "shoe", col: 9 },
];

/**
 * Each (slot, col) maps to one of the new product images in
 * /public/imges/{Tops|Pants|Shoes}/*.webp. This is the single source of truth
 * for image paths — both ProductImage and the hero resolve through imageSrc().
 */
const IMAGE_FOLDER: Record<Slot, string> = {
  top: "Tops",
  bottom: "Pants",
  shoe: "Shoes",
};

const IMAGE_FILES: Record<Slot, string[]> = {
  top: [
    "Brown-Blazer", // 0
    "Rose-Blouse",  // 1
    "Navy-Blazer",  // 2
    "Camel-Blazer", // 3
    "White-Shirt",  // 4
    "Green-Polo",   // 5
    "Blue-Shirt",   // 6
    "Blue-Stripe",  // 7
    "Check-Blazer", // 8
    "Ivory-Blazer", // 9
    "White-Oxford", // 10
  ],
  bottom: [
    "Black",         // 0
    "Linen",         // 1
    "Camel",         // 2
    "Olive",         // 3
    "Cream",         // 4
    "Pleated",       // 5
    "Cargo",         // 6
    "Chinos",        // 7
    "Denim",         // 8
    "Jeans",         // 9
    "Navy-Trousers", // 10
    "Pinstripe",     // 11
  ],
  shoe: [
    "Loafers",       // 0
    "Brogues",       // 1
    "Flats",         // 2
    "Heels",         // 3
    "Oxford",        // 4
    "Pumps",         // 5
    "Boots",         // 6
    "Chelsea-Boots", // 7
    "Runners",       // 8
    "Sneakers",      // 9
  ],
};

/** Resolve the public image URL for a catalog cell. */
export const imageSrc = (slot: Slot, col: number) => {
  const files = IMAGE_FILES[slot];
  const file = files[col] ?? files[0];
  return `/imges/${IMAGE_FOLDER[slot]}/${file}.webp`;
};

export const products: Product[] = raw.map((p) => ({ ...p, slug: slugify(p.name) }));

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);

export const getByCell = (slot: Slot, col: number) =>
  products.find((p) => p.slot === slot && p.col === col);

export const sizesFor = (slot: Slot): string[] =>
  slot === "shoe"
    ? ["36", "37", "38", "39", "40", "41", "42"]
    : ["XS", "S", "M", "L", "XL"];

export const GELATO = ["#d7e8bf", "#f4cdd7", "#f6e9a6", "#cdd7f3", "#f8d6bd"];

/**
 * Soft background tint for each product colour name. Kept light enough that the
 * dark text (#1a1410) stays readable — a true black/navy card would clash — but
 * clearly in the colour family of the garment.
 */
const COLOR_BG: Record<string, string> = {
  Tobacco: "#e3d5c3",
  Rose: "#f4cdd7",
  "Dusty blue": "#cdd7f3",
  Butter: "#f6e9a6",
  Ecru: "#ece4d3",
  Olive: "#d7e0b5",
  "Sky blue": "#cfe4f2",
  "Blue stripe": "#d2ddf0",
  Houndstooth: "#ddd9d2",
  Ivory: "#f1ead9",
  White: "#ece7dd",
  Black: "#d8d6d2",
  Sky: "#cfe4f2",
  Taupe: "#ddd2c4",
  Petrol: "#bcd3d2",
  Grey: "#dcdcdc",
  Khaki: "#ddd6b9",
  Stone: "#e0dace",
  Indigo: "#cdd2ee",
  "Washed blue": "#d3e0ee",
  Navy: "#ccd3e6",
  Charcoal: "#d6d6d8",
  Burgundy: "#ecc9cf",
  Tan: "#e7d6bd",
  Cream: "#f1e9d6",
  Brown: "#ddcbb6",
};

/** Background colour for a product — tinted to match its own colour. */
export const bgFor = (p: Product) =>
  COLOR_BG[p.color] ?? GELATO[products.indexOf(p) % GELATO.length];

/** True colour swatch for each product colour name (used for colour dots). */
const COLOR_HEX: Record<string, string> = {
  Tobacco: "#9b6a43",
  Rose: "#e39ab1",
  "Dusty blue": "#8fa6c4",
  Butter: "#f0d583",
  Ecru: "#ddd1b6",
  Olive: "#717d41",
  "Sky blue": "#9ecae8",
  "Blue stripe": "#a9c0e0",
  Houndstooth: "#b2aca2",
  Ivory: "#f3ecda",
  White: "#ffffff",
  Black: "#1c1c1c",
  Sky: "#9ecae8",
  Taupe: "#b0a089",
  Petrol: "#5f8a8b",
  Grey: "#b7b7b7",
  Khaki: "#bdb17a",
  Stone: "#cfc6b4",
  Indigo: "#46508c",
  "Washed blue": "#9db8d2",
  Navy: "#2c3659",
  Charcoal: "#4a4a4e",
  Burgundy: "#7d2b3a",
  Tan: "#c79a68",
  Cream: "#f1e7cf",
  Brown: "#7a5230",
};

/** The product's real colour as a hex value (for colour swatches/dots). */
export const colorFor = (p: Product) => COLOR_HEX[p.color] ?? "#1a1410";
