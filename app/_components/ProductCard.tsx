import Link from "next/link";
import { type Product } from "./catalog";
import ProductImage, { type Slot } from "./ProductImage";

const IMG_H: Record<Slot, string> = { top: "78%", bottom: "88%", shoe: "40%" };

export default function ProductCard({
  product,
  bg,
}: {
  product: Product;
  bg: string;
}) {
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div
        className="relative flex aspect-5/6 items-center justify-center overflow-hidden rounded-[2.5rem] p-6"
        style={{ backgroundColor: bg }}
      >
        <ProductImage
          slot={product.slot}
          col={product.col}
          style={{ height: IMG_H[product.slot] }}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 px-1">
        <p className="truncate text-base text-[#1a1410] sm:text-xl">
          {product.name}
        </p>
        <p className="shrink-0 text-base text-[#1a1410] sm:text-xl">
          €{product.price}
        </p>
      </div>
    </Link>
  );
}