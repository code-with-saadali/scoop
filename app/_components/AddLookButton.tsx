"use client";

import { useRouter } from "next/navigation";
import { getProduct, sizesFor } from "./catalog";
import { useCart } from "./CartContext";

export default function AddLookButton({ slugs }: { slugs: string[] }) {
  const { add } = useCart();
  const router = useRouter();

  const handleClick = () => {
    slugs.forEach((slug) => {
      const p = getProduct(slug);
      if (!p) return;
      const sizes = sizesFor(p.slot);
      add({
        slug: p.slug,
        name: p.name,
        color: p.color,
        price: p.price,
        slot: p.slot,
        col: p.col,
        size: sizes[Math.floor(sizes.length / 2)],
      });
    });
    router.push("/bag");
  };

  return (
    <button
      onClick={handleClick}
      className="cursor-pointer rounded-full bg-[#1a1410] px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03] active:scale-95 sm:text-base"
    >
      Shop the look
    </button>
  );
}
