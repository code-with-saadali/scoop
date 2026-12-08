import type { Metadata } from "next";
import ShopGrid from "../_components/ShopGrid";

export const metadata: Metadata = {
  title: "Shop — Scoop",
  description: "Every piece in five gelato colours. Jackets, knitwear, trousers and shoes.",
};

export default function ShopPage() {
  return (
    <>
      <main className="min-h-screen px-5 pb-20 pt-28 sm:px-10 sm:pt-36">
        <div className="mx-auto max-w-[1550px]">
          <header className="mb-8 flex items-center gap-3 sm:mb-10">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1a1410" strokeWidth="1.8" strokeLinecap="round" className="shrink-0 opacity-40">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <h1 className="text-4xl font-black tracking-tighter text-[#1a1410] sm:text-6xl">
              Search the freezer
            </h1>
          </header>
          <ShopGrid />
        </div>
      </main>
    </>
  );
}
