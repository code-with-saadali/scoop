import type { Metadata } from "next";
import Looks from "../_components/Looks";

export const metadata: Metadata = {
  title: "Looks — Scoop",
  description: "Five gelato flavours, styled head to toe. Shop the whole look.",
};

export default function LooksPage() {
  return (
    <>
      <main className="min-h-screen pt-24 sm:pt-32">
        <header className="px-5 py-12 text-center sm:px-10 sm:py-20">
          <h1 className="mx-auto max-w-3xl text-5xl font-black leading-[0.95] tracking-tighter text-[#1a1410] sm:text-7xl">
            Four flavours,
            <br />
            four looks
          </h1>
          <p className="mx-auto mt-5 max-w-md text-[#1a1410]/60">
            Each one put together head to toe. Scroll through the fitting room
            and take a whole look home.
          </p>
        </header>

        <Looks heading={false} />
      </main>
    </>
  );
}
