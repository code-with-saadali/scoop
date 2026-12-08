"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getByCell, sizesFor } from "./catalog";
import { useCart } from "./CartContext";
import { type Kind } from "./Garment";

type Gender = "women" | "men";
type Slot = "top" | "bottom" | "shoes";
type Piece = { name: string; price: number; kind: Kind; color: string; src?: string };

const INTERVAL = 4200;
const THEME_MS = 1400;
const slots: Slot[] = ["top", "bottom", "shoes"];

// +1 = right se left, -1 = left se right
const dirs: Record<Slot, 1 | -1> = {
  top: -1,
  bottom: 1,
  shoes: -1,
};

const themes = [
  { name: "Pistachio", bg: "#d6e5bf", word: "#b4c99a" },
  { name: "Lilac", bg: "#dccdf0", word: "#a58bd0" },
  { name: "Peach", bg: "#f7d5bd", word: "#e49a6e" },
  { name: "Sky", bg: "#c5dff2", word: "#6fa5cf" },
  { name: "Butter", bg: "#f5e8a8", word: "#d1b840" },
  { name: "Rose", bg: "#f3cdd6", word: "#d9788f" },
];

const RATIO: Record<Kind, number> = {
  jacket: 256 / 355,
  shirt: 256 / 355,
  blouse: 256 / 355,
  knit: 256 / 355,
  trousers: 256 / 475,
  skirt: 256 / 475,
  loafer: 256 / 194,
};

const catalog: Record<Gender, Record<Slot, Piece[]>> = {
  women: {
    top: [
      { name: "Corduroy jacket", price: 260, kind: "jacket", color: "#6b4423" },
      { name: "Satin blouse", price: 180, kind: "blouse", color: "#7a1230" },
      { name: "Wool blazer", price: 290, kind: "jacket", color: "#2f5d8a" },
      { name: "Cotton cardigan", price: 150, kind: "knit", color: "#e9cf6a" },
      { name: "Cream knit", price: 140, kind: "knit", color: "#efe9dc" },
      { name: "Utility overshirt", price: 170, kind: "jacket", color: "#6b7561" },
    ],
    bottom: [
      { name: "Cigarette trousers", price: 210, kind: "trousers", color: "#16171f" },
      { name: "Satin midi skirt", price: 230, kind: "skirt", color: "#9cc3de" },
      { name: "Wide trousers", price: 200, kind: "trousers", color: "#c9b79c" },
      { name: "Olive trousers", price: 195, kind: "trousers", color: "#5b6650" },
      { name: "Pleat trousers", price: 205, kind: "trousers", color: "#eee6d6" },
    ],
    shoes: [
      { name: "Suede loafer", price: 260, kind: "loafer", color: "#141414" },
      { name: "Burgundy loafer", price: 240, kind: "loafer", color: "#5a1220" },
      { name: "Ballet flat", price: 180, kind: "loafer", color: "#e4d3c0" },
      { name: "Tan loafer", price: 230, kind: "loafer", color: "#b78a5e" },
    ],
  },
  men: {
    top: [
      { name: "Wool blazer", price: 320, kind: "jacket", color: "#33415c" },
      { name: "Chore jacket", price: 240, kind: "jacket", color: "#7a5a34" },
      { name: "Knit cardigan", price: 150, kind: "knit", color: "#6e7d5e" },
      { name: "Utility overshirt", price: 170, kind: "jacket", color: "#6b7561" },
      { name: "Cream knit", price: 140, kind: "knit", color: "#efe9dc" },
    ],
    bottom: [
      { name: "Pleated trousers", price: 190, kind: "trousers", color: "#22232b" },
      { name: "Chino trousers", price: 140, kind: "trousers", color: "#c9b38d" },
      { name: "Grey trousers", price: 160, kind: "trousers", color: "#8d9096" },
      { name: "Olive trousers", price: 150, kind: "trousers", color: "#55603f" },
    ],
    shoes: [
      { name: "Suede loafer", price: 260, kind: "loafer", color: "#141414" },
      { name: "Derby shoe", price: 280, kind: "loafer", color: "#5b3a22" },
      { name: "Tan loafer", price: 230, kind: "loafer", color: "#a67a4f" },
      { name: "Burgundy loafer", price: 250, kind: "loafer", color: "#5a1220" },
    ],
  },
};

const rowBox: Record<Slot, string> = {
  top: "top-0 h-[43%] z-[2]",
  bottom: "top-[40%] h-[49%] z-[1]",
  shoes: "bottom-0 h-[19%] z-[3]",
};

const pillPos: Record<Slot, string> = {
  top: "top-[20%]",
  bottom: "top-[61%]",
  shoes: "top-[95%]",
};

const mod = (n: number, m: number) => ((n % m) + m) % m;

// har slot ki apni fixed direction, step 1 se 3 ke beech random
const stepFor = (slot: Slot) => dirs[slot] * (1 + Math.floor(Math.random() * 3));

const nextTheme = (prev: number) => {
  let n = prev;
  while (n === prev) n = Math.floor(Math.random() * themes.length);
  return n;
};

// Which column of the sprite each piece maps to (shared by the sprite image
// and the "Add the look" button, which resolves the real catalog product).
const SPRITE_COL: Record<string, number> = {
  "Corduroy jacket": 0, "Chore jacket": 0, "Satin blouse": 1,
  "Wool blazer": 2, "Cotton cardigan": 3, "Knit cardigan": 3,
  "Cream knit": 4, "Utility overshirt": 5,
  "Cigarette trousers": 0, "Pleated trousers": 0, "Satin midi skirt": 1,
  "Wide trousers": 2, "Chino trousers": 2, "Olive trousers": 3,
  "Pleat trousers": 4, "Grey trousers": 5,
  "Suede loafer": 0, "Burgundy loafer": 1, "Ballet flat": 2,
  "Tan loafer": 3, "Derby shoe": 4,
};

function PieceImage({ piece }: { piece: Piece }) {
  const isBottom = piece.kind === "trousers" || piece.kind === "skirt";
  const isShoe = piece.kind === "loafer";
  const height = isShoe ? 194 : isBottom ? 475 : 355;
  const offset = isShoe ? 830 : isBottom ? 355 : 0;
  return (
    <div
      role="img"
      aria-label={piece.name}
      className="h-full w-full"
      style={{
        backgroundImage: "url('/images/fashion-catalog.png')",
        backgroundRepeat: "no-repeat",
        backgroundSize: `600% ${(1024 / height) * 100}%`,
        backgroundPosition: `${(SPRITE_COL[piece.name] ?? 0) * 20}% ${(offset / (1024 - height)) * 100}%`,
      }}
    />
  );
}

/* ----------------------------- one sliding line ---------------------------- */

function Row({
  items,
  pos,
  pitch,
  className,
  onMove,
  onDragState,
}: {
  items: Piece[];
  pos: number;
  pitch: number;
  className: string;
  onMove: (delta: number) => void;
  onDragState: (active: boolean) => void;
}) {
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef({ x: 0, moved: false });

  const handleDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, moved: false };
    setDragging(true);
    onDragState(true);
  };

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const dx = e.clientX - start.current.x;
    if (Math.abs(dx) > 6) start.current.moved = true;
    setDrag(dx);
  };

  const handleUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    let steps = 0;

    if (start.current.moved) {
      steps = Math.round(-drag / pitch);
      if (steps === 0 && Math.abs(drag) > 40) steps = drag < 0 ? 1 : -1;
    } else {
      const rect = e.currentTarget.getBoundingClientRect();
      steps = Math.round((e.clientX - rect.left - rect.width / 2) / pitch);
    }

    setDragging(false);
    setDrag(0);
    onDragState(false);
    if (steps) onMove(steps);
  };

  const RANGE = 8;
  const nodes: React.ReactNode[] = [];

  for (let i = pos - RANGE; i <= pos + RANGE; i++) {
    const item = items[mod(i, items.length)];
    const x = (i - pos) * pitch + drag;
    const d = Math.abs(x) / pitch;
    const c = Math.min(d, 1);

    nodes.push(
      <div
        key={i}
        className="absolute left-1/2 top-0 h-full will-change-transform"
        style={{
          aspectRatio: RATIO[item.kind],
          transform: `translateX(calc(-50% + ${x}px)) scale(${1 - 0.32 * c})`,
          filter: `blur(${c * 6}px) saturate(${1 - 0.3 * c})`,
          opacity: Math.max(0.15, 1 - d * 0.22),
          zIndex: d < 0.5 ? 10 : 1,
          // spring: overshoots past the target, then settles back
          transition: dragging
            ? "none"
            : "transform 1100ms cubic-bezier(.34,1.7,.55,1), filter 700ms ease, opacity 700ms ease",
        }}
      >
        <PieceImage piece={item} />
      </div>,
    );
  }

  return (
    <div
      data-scoop
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={handleUp}
      onPointerCancel={handleUp}
      onDragStart={(e) => e.preventDefault()}
      className={`absolute inset-x-0 select-none ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      } ${className}`}
      style={{
        touchAction: "pan-y",
        animation: "scoop-fade 700ms ease-out both",
      }}
    >
      {nodes}
    </div>
  );
}

/* --------------------------------- hero ----------------------------------- */

export default function Hero() {
  const { add } = useCart();
  const [gender, setGender] = useState<Gender>("women");
  const [pos, setPos] = useState<Record<Slot, number>>({ top: 0, bottom: 0, shoes: 0 });
  const [themeIdx, setThemeIdx] = useState(0);
  const [tick, setTick] = useState(0);
  const [pitch, setPitch] = useState(0);
  const [added, setAdded] = useState(false);
  const dragCount = useRef(0);

  const pool = catalog[gender];
  const theme = themes[themeIdx];

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setPitch(w < 640 ? w * 0.42 : w * 0.15);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const move = useCallback((slot: Slot, delta: number) => {
    setPos((p) => ({ ...p, [slot]: p[slot] + delta }));
    setThemeIdx(nextTheme);
    setTick((t) => t + 1);
  }, []);

  const shuffle = useCallback(() => {
    slots.forEach((slot, i) => {
      setTimeout(() => {
        setPos((p) => ({ ...p, [slot]: p[slot] + stepFor(slot) }));
      }, i * 140);
    });
    setThemeIdx(nextTheme);
    setTick((t) => t + 1);
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      if (dragCount.current > 0) setTick((t) => t + 1);
      else shuffle();
    }, INTERVAL);
    return () => clearTimeout(id);
  }, [tick, shuffle]);

  const onDragState = useCallback((active: boolean) => {
    dragCount.current += active ? 1 : -1;
  }, []);

  const switchGender = (g: Gender) => {
    if (g === gender) return;
    setGender(g);
    setPos({ top: 0, bottom: 0, shoes: 0 });
    setThemeIdx(nextTheme);
    setTick((t) => t + 1);
  };

  const current = {
    top: pool.top[mod(pos.top, pool.top.length)],
    bottom: pool.bottom[mod(pos.bottom, pool.bottom.length)],
    shoes: pool.shoes[mod(pos.shoes, pool.shoes.length)],
  };
  const total = current.top.price + current.bottom.price + current.shoes.price;

  const handleAddLook = () => {
    slots.forEach((slot) => {
      const piece = current[slot];
      const cartSlot = (slot === "shoes" ? "shoe" : slot) as
        | "top"
        | "bottom"
        | "shoe";
      const product = getByCell(cartSlot, SPRITE_COL[piece.name] ?? 0);
      if (!product) return;
      const sizes = sizesFor(product.slot);
      add({
        slug: product.slug,
        name: product.name,
        color: product.color,
        price: product.price,
        slot: product.slot,
        col: product.col,
        size: sizes[Math.floor(sizes.length / 2)],
      });
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section
      className="relative isolate flex h-svh w-full items-center justify-center overflow-hidden pb-20 pt-20 sm:pb-24 sm:pt-24"
      style={{
        backgroundColor: theme.bg,
        transition: `background-color ${THEME_MS}ms ease`,
      }}
    >
      <style>{`
        @keyframes scoop-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        @keyframes scoop-word{from{opacity:0;filter:blur(14px);transform:translate(-50%,-46%) scale(.97)}to{opacity:.5;filter:blur(0);transform:translate(-50%,-50%) scale(1)}}
        @media (prefers-reduced-motion:reduce){[data-scoop]{animation:none!important}}
      `}</style>

      {/* layer 0: soft light on the animated color */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 45%, rgba(255,255,255,0.5), rgba(255,255,255,0) 70%), linear-gradient(180deg, rgba(255,255,255,0.18), rgba(0,0,0,0.04))",
        }}
      />

      {/* layer 0: giant word, always BEHIND the images */}
      <h1
        key={theme.name}
        data-scoop
        className="pointer-events-none absolute left-1/2 top-[47%] z-0 select-none text-[26vw] font-black leading-none tracking-tighter lg:text-[16vw]"
        style={{
          color: theme.word,
          opacity: 0.3,
          animation: `scoop-word ${THEME_MS}ms cubic-bezier(.2,.8,.2,1) both`,
        }}
      >
        {theme.name}
      </h1>

      {/* layer 10: stage with the 3 sliding lines (above the word) */}
      <div className="relative z-10 mt-4 h-[68svh] w-full mix-blend-multiply sm:mt-6">
        {pitch > 0 &&
          slots.map((slot) => (
            <Row
              key={`${gender}-${slot}`}
              items={pool[slot]}
              pos={pos[slot]}
              pitch={pitch}
              className={rowBox[slot]}
              onMove={(d) => move(slot, d)}
              onDragState={onDragState}
            />
          ))}

        {slots.map((slot) => (
          <div
            key={`${gender}-${slot}-${current[slot].name}`}
            className={`pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 sm:left-[calc(50%+15dvh)] sm:translate-x-0 ${pillPos[slot]}`}
          >
            <span
              data-scoop
              className="block whitespace-nowrap rounded-full bg-white/80 px-2.5 py-1 text-[11px] text-[#1a1410]/80 shadow-sm backdrop-blur-md sm:px-3.5 sm:py-1.5 sm:text-sm"
              style={{ animation: "scoop-fade 500ms ease-out 450ms both" }}
            >
              {current[slot].name}{" "}
              <b className="ml-0.5 font-semibold text-[#1a1410]">€{current[slot].price}</b>
            </span>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-2 px-3 pb-3 sm:gap-3 sm:px-8 sm:pb-6">
        <div className="flex items-center gap-1.5 sm:gap-3">
          <button
            onClick={shuffle}
            aria-label="Shuffle"
            className="flex cursor-pointer items-center gap-2 rounded-full bg-[#1a1410] p-1 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03] active:scale-95 sm:pr-5 sm:text-base"
          >
            <span className="flex items-center justify-center rounded-full bg-white/90 p-2 text-[#1a1410] sm:p-3">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="4" y="4" width="16" height="16" rx="4" />
                <circle cx="9" cy="9" r="1" fill="currentColor" />
                <circle cx="15" cy="9" r="1" fill="currentColor" />
                <circle cx="9" cy="15" r="1" fill="currentColor" />
                <circle cx="15" cy="15" r="1" fill="currentColor" />
              </svg>
            </span>
            <span className="hidden sm:inline">Shuffle</span>
          </button>

          <div className="flex items-center rounded-full bg-white/60 p-1 backdrop-blur-md">
            {(["women", "men"] as Gender[]).map((g) => (
              <button
                key={g}
                onClick={() => switchGender(g)}
                className={`cursor-pointer rounded-full px-3 py-2.5 text-xs font-semibold capitalize transition-colors duration-200 sm:px-4 sm:text-base ${
                  gender === g ? "bg-[#1a1410] text-white" : "text-[#1a1410]"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden text-right sm:block">
            <p className="text-xs text-[#1a1410]/60">The look</p>
            <p className="text-2xl font-semibold leading-none text-[#1a1410]">€{total}</p>
          </div>
          <button
            onClick={handleAddLook}
            aria-label="Add the look to bag"
            className="flex cursor-pointer items-center gap-1.5 rounded-full bg-white/80 px-4 py-3 text-sm font-semibold text-[#1a1410] backdrop-blur-md transition-transform duration-200 hover:scale-[1.03] active:scale-95 sm:gap-2 sm:px-6 sm:py-3.5 sm:text-base"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {added ? (
                <path d="M5 13l4 4L19 7" />
              ) : (
                <>
                  <path d="M6 8h12l-1 12H7L6 8Z" />
                  <path d="M9 8a3 3 0 0 1 6 0" />
                </>
              )}
            </svg>
            <span className="hidden sm:inline">
              {added ? "Added to bag" : "Add the look"}
            </span>
            <span className="sm:hidden">{added ? "Added" : `Add · €${total}`}</span>
          </button>
        </div>
      </div>
    </section>
  );
}