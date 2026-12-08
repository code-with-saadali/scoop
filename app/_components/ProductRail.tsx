// ProductRail.tsx
import Link from "next/link";
import { bgFor, products } from "./catalog";
import ProductCard from "./ProductCard";
import Marquee from "./Marquee";

const newArrivals = products.filter((p) => p.isNew).slice(0, 10);

function Hanger() {
  return (
    <svg
      width="150"
      height="64"
      viewBox="0 0 150 64"
      fill="none"
      className="mx-auto block"
      aria-hidden
    >
      {/* hook (loop sits on the rail line) */}
      <path
        d="M75 34 V26 C75 22 82 21 82 14 C82 9 78 6 74 6 C70 6 67 9 67 13"
        stroke="#8f9399"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* arms */}
      <path
        d="M75 34 L6 63 M75 34 L144 63"
        stroke="#8f9399"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ProductRail() {
  return (
    <section className="overflow-x-clip">
      <div className="mx-auto mb-10 flex max-w-[1550px] items-center justify-between gap-4 px-5 sm:mb-14 sm:px-10">
        <h2 className="text-4xl font-black leading-none tracking-tighter text-[#1a1410] sm:text-6xl lg:text-7xl">
          Fresh off the rail
        </h2>
        <Link
          href="/new"
          className="flex shrink-0 cursor-pointer items-center gap-3 rounded-full bg-[#1a1410] py-1.5 pl-5 pr-1.5 text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.03] active:scale-95 sm:gap-4 sm:py-2 sm:pl-6 sm:pr-2 sm:text-lg"
        >
          See all new in
          <span className="flex items-center justify-center rounded-full bg-white p-2.5 text-[#1a1410] sm:p-3">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </span>
        </Link>
      </div>

      {/* Rail (full width of the section) */}
      <div className="relative">
        {/* rail line: passes through the hook loops */}
        <div className="pointer-events-none absolute inset-x-0 top-[12px] border-t-[3px] border-[#1a1410]/60 shadow-[0_2px_3px_rgba(0,0,0,0.12)]" />

        <Marquee speed={45}>
          {newArrivals.map((p) => (
            <div
              key={p.slug}
              className="shrink-0 basis-[56vw] pr-4 sm:basis-[31vw] sm:pr-6 lg:basis-[17.5vw] lg:pr-9"
            >
              <Hanger />
              <ProductCard product={p} bg={bgFor(p)} />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}