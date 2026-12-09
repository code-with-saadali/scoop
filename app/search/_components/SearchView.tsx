// SearchView.tsx
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { bgFor, products } from "../../_components/catalog";
import ProductImage from "../../_components/ProductImage";

const TRY = ["Loafer", "Blazer", "Trousers", "Suede", "Knit"];

const IMG_H = { top: "84%", bottom: "92%", shoe: "50%" } as const;

export default function SearchView() {
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return products;
    return products.filter((p) =>
      [p.name, p.color, p.category].some((v) =>
        String(v).toLowerCase().includes(term),
      ),
    );
  }, [q]);

  return (
    <div className="relative min-h-screen px-5 pb-24 pt-36 sm:px-10 sm:pt-44">
      <div className="mx-auto max-w-[1550px]">
      {/* input */}
      <label className="flex items-center gap-3 border-b-2 border-[#1a1410] pb-4 sm:gap-6 sm:pb-5">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#1a1410"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="h-7 w-7 shrink-0 sm:h-10 sm:w-10"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search the freezer"
          className="min-w-0 flex-1 bg-transparent text-2xl font-black leading-none tracking-tighter text-[#1a1410] outline-none placeholder:text-[#1a1410]/50 sm:text-5xl lg:text-6xl"
        />
      </label>

      {/* chips + count */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="mr-1 text-lg text-[#1a1410]/50">Try</span>
          {TRY.map((t) => (
            <button
              key={t}
              onClick={() => setQ(t)}
              className="cursor-pointer rounded-full bg-white px-5 py-3 text-base text-[#1a1410] transition-all duration-200 hover:scale-[1.04] active:scale-95 sm:text-lg"
            >
              {t}
            </button>
          ))}
        </div>
        <p className="text-lg text-[#1a1410]/50">{results.length} pieces</p>
      </div>

      {/* grid */}
      {results.length === 0 ? (
        <p className="py-32 text-center text-2xl text-[#1a1410]/50">
          Nothing found for “{q}”.
        </p>
      ) : (
        <div className="mt-16 grid grid-cols-2 gap-3 sm:mt-24 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {results.map((p) => (
            <Link key={p.slug} href={`/product/${p.slug}`} className="group block">
              <div
                className="arch relative flex aspect-4/5 items-end justify-center overflow-hidden p-6"
                style={{ backgroundColor: bgFor(p) }}
              >
                <ProductImage
                  slot={p.slot}
                  col={p.col}
                  style={{ height: IMG_H[p.slot] }}
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <p className="truncate text-base text-[#1a1410] sm:text-xl">{p.name}</p>
                <p className="shrink-0 text-base text-[#1a1410] sm:text-xl">€{p.price}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
      </div>
    </div>
  );
}