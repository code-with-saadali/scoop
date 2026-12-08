"use client";

import Link from "next/link";
import { useState } from "react";
import ProductImage, { type Slot } from "./ProductImage";

type Category = {
  name: string;
  href: string;
  pieces: number;
  bg: string;
  slot: Slot;
  col: number;
  imgH: string;
};

const categories: Category[] = [
  { name: "Outerwear", href: "/shop", pieces: 5, bg: "#d7e8bf", slot: "top", col: 0, imgH: "52%" },
  { name: "Knitwear & Tops", href: "/shop", pieces: 4, bg: "#f6e9a6", slot: "top", col: 4, imgH: "52%" },
  { name: "Tailoring", href: "/shop", pieces: 3, bg: "#cdd7f3", slot: "top", col: 2, imgH: "58%" },
  { name: "Trousers & Skirts", href: "/shop", pieces: 13, bg: "#f4cdd7", slot: "bottom", col: 1, imgH: "66%" },
  { name: "Shoes", href: "/shop", pieces: 17, bg: "#f8d6bd", slot: "shoe", col: 1, imgH: "26%" },
];

export default function Categories() {
  const [active, setActive] = useState(2);

  return (
    <div className="mx-auto max-w-[1550px]">
      <div className="mb-6 flex items-end justify-between gap-4 sm:mb-10">
        <h2 className="text-2xl font-black tracking-tighter text-[#1a1410] sm:text-4xl">
          Pick a flavour
        </h2>
        <Link
          href="/shop"
          className="shrink-0 text-sm font-semibold text-[#1a1410]/60 transition-colors hover:text-[#1a1410] sm:text-lg"
        >
          Shop everything →
        </Link>
      </div>

      {/* Mobile: horizontal snap scroll · md+: hover accordion */}
      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:snap-none md:gap-4 md:overflow-visible">
        {categories.map((c, i) => {
          const isActive = active === i;
          return (
            <Link
              key={c.name}
              href={c.href}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              style={{ backgroundColor: c.bg }}
              className={`group relative h-[46vh] max-h-[640px] min-h-[300px] shrink-0 snap-start overflow-hidden rounded-[2rem] transition-[flex-grow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] sm:h-[62vh] sm:min-h-[380px] md:shrink ${
                isActive
                  ? "w-[82%] sm:w-[70%] md:w-auto md:flex-[2.6]"
                  : "w-[60%] sm:w-[46%] md:w-auto md:flex-[1]"
              }`}
            >
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <ProductImage slot={c.slot} col={c.col} style={{ height: c.imgH }} />
              </div>

              {/* vertical label — md collapsed cards only */}
              <span
                className={`pointer-events-none absolute bottom-6 left-5 hidden whitespace-nowrap text-2xl font-black tracking-tight text-[#1a1410] [writing-mode:vertical-rl] rotate-180 lg:text-3xl ${
                  isActive ? "" : "md:block"
                }`}
              >
                {c.name}
              </span>

              {/* horizontal label + pieces — mobile always, md when active */}
              <div
                className={`pointer-events-none absolute inset-x-5 bottom-5 flex items-center justify-between gap-2 ${
                  isActive ? "md:flex" : "md:hidden"
                }`}
              >
                <span className="truncate text-xl font-black tracking-tight text-[#1a1410] sm:text-3xl lg:text-4xl">
                  {c.name}
                </span>
                <span className="shrink-0 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#1a1410] backdrop-blur-md sm:text-sm">
                  {c.pieces} pieces
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
