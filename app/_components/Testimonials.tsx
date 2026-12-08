import Reveal from "./Reveal";

type Receipt = {
  order: string;
  date: string;
  items: { name: string; price: number }[];
  total: number;
  quote: string;
  name: string;
  city: string;
  tilt: string;
};

const receipts: Receipt[] = [
  {
    order: "G-2041",
    date: "12 Oct 2026",
    items: [
      { name: "Corduroy jacket", price: 260 },
      { name: "Wide wool trousers", price: 180 },
    ],
    total: 440,
    quote: "Wore the jacket three days straight. No regrets, only compliments.",
    name: "Amira",
    city: "Lisbon",
    tilt: "-2.5deg",
  },
  {
    order: "G-2117",
    date: "28 Oct 2026",
    items: [
      { name: "Bouclé jacket", price: 240 },
      { name: "Bow ballet flat", price: 260 },
    ],
    total: 500,
    quote: "Pressed shuffle one too many times and bought the whole look.",
    name: "Jonah",
    city: "Copenhagen",
    tilt: "1.5deg",
  },
  {
    order: "G-2190",
    date: "4 Nov 2026",
    items: [
      { name: "Cable crewneck", price: 240 },
      { name: "Patent loafer", price: 180 },
    ],
    total: 420,
    quote: "Arrived in two days and the knit is impossibly warm. Scoop again.",
    name: "Sofia",
    city: "Milan",
    tilt: "-1deg",
  },
];

export default function Testimonials() {
  return (
    <div className="mx-auto max-w-[1550px]">
      <h2 className="mb-8 text-2xl font-black tracking-tighter text-[#1a1410] sm:mb-12 sm:text-4xl">
        Overheard at the till
      </h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {receipts.map((r, i) => (
          <Reveal key={r.order} delay={(i % 3) * 90}>
            <figure
              className="mx-auto w-full max-w-[340px] rounded-xl bg-white p-6 font-mono text-[#1a1410] shadow-[0_18px_50px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1"
              style={{ transform: `rotate(${r.tilt})` }}
            >
              <div className="border-b border-dashed border-[#1a1410]/25 pb-3 text-center">
                <p className="font-sans text-xl font-black tracking-tighter">scoop</p>
                <p className="mt-1 text-[11px] uppercase tracking-widest text-[#1a1410]/50">
                  Order {r.order} · {r.date}
                </p>
              </div>

              <div className="space-y-1.5 border-b border-dashed border-[#1a1410]/25 py-3 text-sm">
                {r.items.map((it) => (
                  <div key={it.name} className="flex justify-between gap-2">
                    <span className="truncate">{it.name}</span>
                    <span>€{it.price}</span>
                  </div>
                ))}
                <div className="flex justify-between gap-2 pt-1.5 font-bold">
                  <span>TOTAL</span>
                  <span>€{r.total}</span>
                </div>
              </div>

              <blockquote className="py-4 font-sans text-base leading-snug text-[#1a1410]/85">
                “{r.quote}”
              </blockquote>

              <figcaption className="text-xs uppercase tracking-widest text-[#1a1410]/50">
                {r.name} — {r.city}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
