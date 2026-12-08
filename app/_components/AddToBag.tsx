"use client";

import Link from "next/link";
import { useState } from "react";
import { type Product, sizesFor } from "./catalog";
import { useCart } from "./CartContext";

export default function AddToBag({ product }: { product: Product }) {
  const { add } = useCart();
  const sizes = sizesFor(product.slot);
  const [size, setSize] = useState(sizes[Math.floor(sizes.length / 2)]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(
      {
        slug: product.slug,
        name: product.name,
        color: product.color,
        price: product.price,
        slot: product.slot,
        col: product.col,
        size,
      },
      qty,
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="mt-8">
      {/* Size */}
      <div className="mb-6">
        <p className="mb-2 text-sm font-semibold text-[#1a1410]">
          Size · <span className="text-[#1a1410]/50">{size}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`h-11 min-w-11 cursor-pointer rounded-full px-4 text-sm font-semibold transition-colors ${
                size === s
                  ? "bg-[#1a1410] text-white"
                  : "bg-[#1a1410]/5 text-[#1a1410] hover:bg-[#1a1410]/10"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity + add */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex h-14 w-36 shrink-0 items-center justify-between rounded-full bg-[#1a1410]/5 px-2">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-xl font-semibold text-[#1a1410] transition-colors hover:bg-black/5"
          >
            −
          </button>
          <span className="w-8 text-center font-semibold">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            aria-label="Increase quantity"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-xl font-semibold text-[#1a1410] transition-colors hover:bg-black/5"
          >
            +
          </button>
        </div>

        <button
          onClick={handleAdd}
          className="flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1a1410] pl-7 pr-2 text-base font-semibold text-white transition-transform duration-200 hover:scale-[1.02] active:scale-95 sm:w-auto sm:flex-1"
        >
          {added ? "Added to bag" : "Add to bag"}
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {added ? (
                <path d="M5 13l4 4L19 7" />
              ) : (
                <>
                  <path d="M6 8h12l-1 12H7L6 8Z" />
                  <path d="M9 8a3 3 0 0 1 6 0" />
                </>
              )}
            </svg>
          </span>
        </button>
      </div>

      {added && (
        <Link
          href="/bag"
          className="mt-3 inline-block text-sm font-semibold text-[#1a1410] underline underline-offset-4"
        >
          View bag →
        </Link>
      )}
    </div>
  );
}
