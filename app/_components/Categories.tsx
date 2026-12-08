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
      {/* Header */}
      <div className="mb-6 flex items-end justify-between gap-4 sm:mb-10">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#1a1410]/50 sm:text-sm">
            Browse by category
          </p>
          <h2 className="text-2xl font-black tracking-tighter text-[#1a1410] sm:text-4xl">
            Pick a flavour
          </h2>
        </div>
        <Link
          href="/shop"
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1a1410]/60 transition-colors hover:text-[#1a1410] sm:text-lg"
        >
          Shop everything
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </div>

      {/* Mobile: horizontal snap scroll · md+: hover accordion */}
      <div
        role="list"
        className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:snap-none md:gap-4 md:overflow-visible md:px-0"
      >
        {categories.map((c, i) => {
          const isActive = active === i;
          const num = String(i + 1).padStart(2, "0");

          return (
            <Link
              key={c.name}
              href={c.href}
              role="listitem"
              aria-label={`${c.name} — ${c.pieces} pieces`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              style={{ backgroundColor: c.bg }}
              className={`group relative h-[46vh] max-h-[640px] min-h-[320px] w-[72%] shrink-0 snap-start overflow-hidden rounded-[2rem] outline-none ring-offset-2 ring-offset-[#fbf7f0] transition-[flex-grow,transform] duration-500 ease-[cubic-bezier(.22,1,.36,1)] focus-visible:ring-2 focus-visible:ring-[#1a1410] motion-reduce:transition-none active:scale-[0.98] sm:h-[62vh] sm:min-h-[400px] sm:w-[52%] md:w-auto md:shrink md:active:scale-100 ${
                isActive ? "md:flex-[2.6]" : "md:flex-[1]"
              }`}
            >
              {/* product image — sits directly on the coloured card so
                  mix-blend-multiply can drop the sprite's white background.
                  No transform/opacity/filter wrapper around it (those create a
                  stacking context that isolates the blend and brings the white
                  back). */}
              <div className="absolute inset-0 flex items-center justify-center p-4 pb-16">
                <ProductImage slot={c.slot} col={c.col} style={{ height: c.imgH }} />
              </div>

              {/* top row: index + arrow */}
              <div className="pointer-events-none absolute inset-x-5 top-5 flex items-start justify-between">
                <span className="text-xs font-bold tabular-nums tracking-widest text-[#1a1410]/50 sm:text-sm">
                  {num}
                </span>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full bg-[#1a1410] text-white transition-all duration-500 sm:h-11 sm:w-11 ${
                    isActive
                      ? "scale-100 opacity-100"
                      : "scale-90 opacity-100 md:scale-50 md:opacity-0"
                  } group-hover:rotate-45`}
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M8 7h9v9" />
                  </svg>
                </span>
              </div>

              {/* bottom gradient for label legibility */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/[0.07] to-transparent"
              />

              {/* vertical label — md collapsed cards only */}
              <span
                className={`pointer-events-none absolute bottom-6 left-5 hidden whitespace-nowrap text-2xl font-black tracking-tight text-[#1a1410] transition-opacity duration-300 [writing-mode:vertical-rl] rotate-180 md:block lg:text-3xl ${
                  isActive ? "md:opacity-0" : "md:opacity-100 md:delay-200"
                }`}
              >
                {c.name}
              </span>

              {/* horizontal label + pieces — mobile always, md when active */}
              <div
                className={`pointer-events-none absolute inset-x-5 bottom-5 flex items-center justify-between gap-2 transition-all duration-500 ${
                  isActive
                    ? "md:translate-y-0 md:opacity-100 md:delay-150"
                    : "md:translate-y-3 md:opacity-0"
                }`}
              >
                <span className="truncate text-xl font-black tracking-tight text-[#1a1410] sm:text-3xl lg:text-4xl">
                  {c.name}
                </span>
                <span className="shrink-0 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#1a1410] shadow-sm backdrop-blur-md sm:text-sm">
                  {c.pieces} pieces
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Mobile scroll hint dots */}
      <div className="mt-4 flex justify-center gap-1.5 md:hidden" aria-hidden>
        {categories.map((c, i) => (
          <span
            key={c.name}
            className="h-1.5 w-1.5 rounded-full bg-[#1a1410]/20"
          />
        ))}
      </div>
    </div>
  );
}