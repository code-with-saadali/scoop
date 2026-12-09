"use client";

import { useEffect, useState } from "react";
import { bgFor, getProduct, type Product } from "./catalog";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

const KEY = "scoop:recently-viewed";
const STORE_MAX = 12; // how many slugs we keep in history
const SHOW_MAX = 4; // how many we render

/**
 * Shows the products this visitor has recently opened, read from localStorage.
 * On a product page, pass `currentSlug` — the component records that product as
 * viewed (moved to the front of the history) and lists the *previous* views.
 * Renders nothing until there is at least one earlier view, so it never shows
 * an empty heading and never causes an SSR/client mismatch.
 */
export default function RecentlyViewed({
  currentSlug,
  title = "Recently viewed",
  className = "mt-24 sm:mt-32",
}: {
  currentSlug?: string;
  title?: string;
  className?: string;
}) {
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => {
    let stored: string[] = [];
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) stored = JSON.parse(raw);
    } catch {
      stored = [];
    }
    if (!Array.isArray(stored)) stored = [];

    // Display everything seen so far except the product being viewed now.
    setSlugs(stored.filter((s) => s !== currentSlug));

    // Record the current product at the front of the history.
    if (currentSlug) {
      const next = [currentSlug, ...stored.filter((s) => s !== currentSlug)].slice(
        0,
        STORE_MAX,
      );
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable — history just won't persist */
      }
    }
  }, [currentSlug]);

  const items = slugs
    .map(getProduct)
    .filter((p): p is Product => Boolean(p))
    .slice(0, SHOW_MAX);

  if (items.length === 0) return null;

  return (
    <section className={className}>
      <h2 className="mb-8 text-3xl font-black leading-none tracking-tighter text-[#1a1410] sm:mb-12 sm:text-5xl">
        {title}
      </h2>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
        {items.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 4) * 60}>
            <ProductCard product={p} bg={bgFor(p)} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
