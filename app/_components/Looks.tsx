import Link from "next/link";
import AddLookButton from "./AddLookButton";
import { getByCell } from "./catalog";
import ProductImage, { type Slot } from "./ProductImage";

type Item = { name: string; color: string; price: number; slot: Slot; col: number };
type Look = {
  flavour: string;
  bg: string;
  deep: string;
  desc: string;
  hero: number; // items ka index jo left card mein dikhana hai
  photo?: string;
  items: Item[];
};

const looks: Look[] = [
  {
    flavour: "Blueberry",
    bg: "#c7d3f2",
    deep: "#a6b7e6",
    hero: 0,
    desc: "Cool blue tailoring, a soft silk trouser and a polished derby.",
    items: [
      { name: "Tailored blazer", color: "Dusty blue", price: 240, slot: "top", col: 2 },
      { name: "Silk wide trousers", color: "Dove", price: 180, slot: "bottom", col: 2 },
      { name: "Polished derby", color: "Black", price: 260, slot: "shoe", col: 4 },
    ],
  },
  {
    flavour: "Strawberry",
    bg: "#f3c6d2",
    deep: "#eca8b8",
    hero: 2,
    desc: "Pink on pink, pearls on bouclé, and a slingback that clicks.",
    items: [
      { name: "Bouclé jacket", color: "Rose", price: 240, slot: "top", col: 1 },
      { name: "Tweed mini skirt", color: "Blush", price: 240, slot: "bottom", col: 1 },
      { name: "Bow ballet flat", color: "Ivory", price: 260, slot: "shoe", col: 2 },
    ],
  },
  {
    flavour: "Pistachio",
    bg: "#cfe3b3",
    deep: "#b4ce8f",
    hero: 0,
    desc: "Corduroy, olive and a burgundy loafer. Autumn with a little sugar.",
    items: [
      { name: "Corduroy jacket", color: "Tobacco", price: 260, slot: "top", col: 0 },
      { name: "Fluid wide trousers", color: "Petrol", price: 210, slot: "bottom", col: 3 },
      { name: "Burgundy loafer", color: "Burgundy", price: 180, slot: "shoe", col: 1 },
    ],
  },
  {
    flavour: "Lemon",
    bg: "#f2e59a",
    deep: "#e3d05f",
    hero: 2,
    desc: "A cable knit, ecru trousers and black patent. Bright, sharp, easy.",
    items: [
      { name: "Cable crewneck", color: "Ecru", price: 240, slot: "top", col: 4 },
      { name: "Ecru wide trousers", color: "Ecru", price: 160, slot: "bottom", col: 4 },
      { name: "Patent loafer", color: "Black", price: 180, slot: "shoe", col: 0 },
    ],
  },
];

// left card mein hero piece ki height (image area ke %)
const HERO_H: Record<Slot, string> = { top: "76%", bottom: "86%", shoe: "42%" };

// har card thora neeche stick hota hai, offset chhota taake sab viewport mein rahein
const stickyTop = ["top-24", "top-[6.75rem]", "top-[7.5rem]", "top-[8.25rem]"];

export default function Looks({ heading = true }: { heading?: boolean }) {
  return (
    <>
      {heading && (
        <div className="mx-auto max-w-[1550px] px-5 py-14 sm:px-10 sm:py-16">
          <h2 className="text-3xl font-black leading-none tracking-tighter text-[#1a1410] sm:text-5xl">
            Shop the look
          </h2>
        </div>
      )}

      {/* sticky ke liye is container ya iske parents par overflow hidden nahi hona chahiye */}
      <div className="px-5 pb-24 sm:px-10">
        {looks.map((look, idx) => {
          const slugs = look.items
            .map((it) => getByCell(it.slot, it.col)?.slug)
            .filter((s): s is string => Boolean(s));
          const hero = look.items[look.hero] ?? look.items[0];

          return (
            <section
              key={look.flavour}
              style={{ backgroundColor: look.bg }}
              // height = viewport - 10rem, width = kinaron tak (max 1400px)
              className={`sm:sticky ${stickyTop[idx % stickyTop.length]} mx-auto mb-10 grid h-[68dvh] max-w-[1400px] grid-rows-[minmax(0,1fr)_auto] gap-3 rounded-[2rem] p-3 shadow-[0_-10px_40px_rgba(0,0,0,0.06)] sm:mb-16 sm:h-[calc(100dvh-10rem)] sm:p-4 lg:grid-cols-[0.9fr_1fr] lg:grid-rows-[minmax(0,1fr)] lg:gap-8`}
            >
              {/* Left: sirf ek piece (shirt ya shoes) */}
              <div
                className="relative flex min-h-0 items-center justify-center overflow-hidden rounded-[1.5rem]"
                style={{ backgroundColor: look.deep }}
              >
                {look.photo ? (
                  <div
                    role="img"
                    aria-label={`${look.flavour} look`}
                    className="absolute inset-0 bg-cover bg-top"
                    style={{ backgroundImage: `url('${look.photo}')` }}
                  />
                ) : (
                  <ProductImage
                    slot={hero.slot}
                    col={hero.col}
                    style={{ height: HERO_H[hero.slot] }}
                  />
                )}
              </div>

              {/* Details */}
              <div className="flex min-h-0 flex-col justify-center lg:pr-6">
                <h3 className="text-2xl font-black leading-none tracking-tighter text-[#1a1410] sm:text-5xl">
                  {look.flavour}
                </h3>
                <p className="mt-2 max-w-sm text-sm text-[#1a1410]/70 sm:text-lg">
                  {look.desc}
                </p>

                <ul className="mt-3 space-y-2 sm:mt-6 sm:space-y-3">
                  {look.items.map((it) => (
                    <li
                      key={it.name}
                      className="flex items-center gap-3 rounded-2xl bg-white/55 p-1.5 backdrop-blur-sm sm:gap-4 sm:p-2.5"
                    >
                      <div className="relative flex aspect-square shrink-0 basis-10 items-end justify-center overflow-hidden rounded-xl bg-white sm:basis-14">
                        <ProductImage
                          slot={it.slot}
                          col={it.col}
                          style={{ height: it.slot === "shoe" ? "48%" : "84%" }}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm text-[#1a1410] sm:text-lg">
                          {it.name}
                        </p>
                        <p className="text-xs text-[#1a1410]/55 sm:text-sm">
                          {it.color}
                        </p>
                      </div>
                      <p className="shrink-0 pr-2 text-sm text-[#1a1410] sm:text-lg">
                        €{it.price}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 sm:mt-6">
                  {heading ? (
                    <Link
                      href="/looks"
                      className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#1a1410] py-1 pl-5 pr-1 text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.03] active:scale-95 sm:py-1.5 sm:pl-6 sm:pr-1.5 sm:text-base"
                    >
                      See all looks
                      <span className="flex items-center justify-center rounded-full bg-white p-2 text-[#1a1410] sm:p-2.5">
                        <svg
                          width="16"
                          height="16"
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
                  ) : (
                    <AddLookButton slugs={slugs} />
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}