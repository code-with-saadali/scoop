import type { Metadata } from "next";
import ProductCard from "../_components/ProductCard";
import Reveal from "../_components/Reveal";
import { GELATO, products } from "../_components/catalog";

export const metadata: Metadata = {
  title: "New in",
  description:
    "The latest drops, fresh off the rail. New-season jackets, knitwear, tailoring and shoes in gelato colours.",
  alternates: { canonical: "/new" },
  openGraph: {
    title: "New in · Scoop",
    description: "The latest drops, fresh off the rail.",
    url: "/new",
  },
};

const newArrivals = products.filter((p) => p.isNew);

export default function NewPage() {
  return (
    <>
      <main className="min-h-screen px-5 pb-20 pt-28 sm:px-10 sm:pt-36">
        <div className="mx-auto max-w-[1550px]">
          <header className="mb-8 sm:mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#1a1410]/40">
              Fresh off the rail
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tighter text-[#1a1410] sm:text-5xl">
              New in
            </h1>
          </header>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {newArrivals.map((p, i) => (
              <Reveal key={p.name} delay={(i % 4) * 60}>
                <ProductCard product={p} bg={GELATO[i % GELATO.length]} />
              </Reveal>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
