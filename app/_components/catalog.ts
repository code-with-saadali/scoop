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

/* Each product maps to its own transparent image: /images/catalog/{slot}-{col}.webp */
const raw: RawProduct[] = [
  // Tops (row 1)
  { name: "Corduroy jacket", color: "Tobacco", price: 260, category: "Outerwear", slot: "top", col: 0, isNew: true },
  { name: "Bouclé jacket", color: "Rose", price: 240, category: "Outerwear", slot: "top", col: 1, isNew: true },
  { name: "Tailored blazer", color: "Dusty blue", price: 240, category: "Tailoring", slot: "top", col: 2, isNew: true },
  { name: "Cashmere cardigan", color: "Butter", price: 360, category: "Knitwear & Tops", slot: "top", col: 3, isNew: true },
  { name: "Cable crewneck", color: "Ecru", price: 240, category: "Knitwear & Tops", slot: "top", col: 4 },
  { name: "Suede overshirt", color: "Olive", price: 220, category: "Outerwear", slot: "top", col: 5, isNew: true },

  // Bottoms (row 2)
  { name: "Cigarette trousers", color: "Black", price: 195, category: "Trousers & Skirts", slot: "bottom", col: 0 },
  { name: "Satin midi skirt", color: "Sky", price: 240, category: "Trousers & Skirts", slot: "bottom", col: 1, isNew: true },
  { name: "Fluid wide trousers", color: "Taupe", price: 210, category: "Trousers & Skirts", slot: "bottom", col: 2, isNew: true },
  { name: "Olive trousers", color: "Petrol", price: 185, category: "Trousers & Skirts", slot: "bottom", col: 3 },
  { name: "Ecru wide trousers", color: "Ecru", price: 160, category: "Trousers & Skirts", slot: "bottom", col: 4 },
  { name: "Pleated trousers", color: "Grey", price: 195, category: "Trousers & Skirts", slot: "bottom", col: 5, isNew: true },

  // Shoes (row 3)
  { name: "Patent loafer", color: "Black", price: 180, category: "Shoes", slot: "shoe", col: 0 },
  { name: "Burgundy loafer", color: "Burgundy", price: 180, category: "Shoes", slot: "shoe", col: 1 },
  { name: "Ballet flat", color: "Ivory", price: 290, category: "Shoes", slot: "shoe", col: 2, isNew: true },
  { name: "Kitten slingback", color: "Tan", price: 290, category: "Shoes", slot: "shoe", col: 3, isNew: true },
  { name: "Polished derby", color: "Black", price: 260, category: "Shoes", slot: "shoe", col: 4 },
  { name: "Satin mule", color: "Cream", price: 260, category: "Shoes", slot: "shoe", col: 5, isNew: true },
];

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

/** Deterministic gelato colour for a product (stable across pages). */
export const bgFor = (p: Product) =>
  GELATO[products.indexOf(p) % GELATO.length];
