"use client";

import { useState } from "react";
import { categories, GELATO, products, type Category } from "./catalog";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

const tabs: (Category | "All")[] = ["All", ...categories];

export default function ShopGrid() {
  const [filter, setFilter] = useState<Category | "All">("All");
  const list =
    filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <>
      {/* Filter chips */}
      <div className="mb-8 flex flex-wrap items-center gap-2 sm:mb-10 sm:gap-3">
        <span className="mr-1 text-sm font-semibold text-[#1a1410]/40">Try</span>
        {tabs.map((t) => {
          const active = filter === t;
          return (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                active
                  ? "bg-[#1a1410] text-white"
                  : "bg-[#1a1410]/5 text-[#1a1410] hover:bg-[#1a1410]/10"
              }`}
            >
              {t}
            </button>
          );
        })}
        <span className="ml-auto text-sm text-[#1a1410]/40">
          {list.length} pieces
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {list.map((p, i) => (
          <Reveal key={`${filter}-${p.name}`} delay={(i % 4) * 60}>
            <ProductCard product={p} bg={GELATO[i % GELATO.length]} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
