import type { Metadata } from "next";
import Categories from "./_components/Categories";
import Hero from "./_components/Hero";
import Looks from "./_components/Looks";
import ProductRail from "./_components/ProductRail";
import Reveal from "./_components/Reveal";
import Testimonials from "./_components/Testimonials";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />

      <main className="w-full">
        <section className="px-5 py-16 sm:px-10 sm:py-24">
          <Reveal>
            <Categories />
          </Reveal>
        </section>

        <section className="pb-16 sm:pb-24">
          <ProductRail />
        </section>

        <Looks />

        <section className="px-5 py-16 sm:px-10 sm:py-24">
          <Testimonials />
        </section>
      </main>
    </>
  );
}
