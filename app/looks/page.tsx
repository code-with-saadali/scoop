import type { Metadata } from "next";
import Looks from "../_components/Looks";

export const metadata: Metadata = {
  title: "Looks",
  description:
    "Gelato flavours styled head to toe. Scroll the fitting room and shop a whole look in one tap.",
  alternates: { canonical: "/looks" },
  openGraph: {
    title: "Looks · Scoop",
    description: "Gelato flavours styled head to toe. Shop the whole look.",
    url: "/looks",
  },
};

export default function LooksPage() {
  return (
    <>
      <main className="min-h-screen pt-24 sm:pt-32">
        <header className="px-5 py-12 text-center sm:px-10 sm:py-20">
          <h1 className="mx-auto max-w-3xl text-4xl font-black leading-[0.95] tracking-tighter text-[#1a1410] sm:text-5xl">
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
