// CartDrawer.tsx
"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { products } from "./catalog";
import { useCart } from "./CartContext";
import ProductImage from "./ProductImage";

const FREE_AT = 200;

export default function CartDrawer() {
  const { items, count, isOpen, closeCart, setQty, remove } = useCart();
  const router = useRouter();

  const goToCheckout = () => {
    closeCart();
    router.push("/checkout");
  };

  const lines = items
    .map((it) => ({ ...it, product: products.find((p) => p.slug === it.slug) }))
    .filter((l) => l.product);

  const subtotal = lines.reduce((s, l) => s + l.product!.price * l.qty, 0);
  const progress = Math.min(100, (subtotal / FREE_AT) * 100);
  const unlocked = subtotal >= FREE_AT;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeCart]);

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-[60] ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      {/* backdrop */}
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-black/20 backdrop-blur-md transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* panel */}
      <aside
        className={`absolute bottom-3 left-3 right-3 top-3 flex flex-col overflow-hidden rounded-[2rem] bg-[#f7f2ec] shadow-[0_20px_60px_rgba(0,0,0,0.2)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] sm:left-auto sm:w-[440px] ${
          isOpen ? "translate-x-0" : "translate-x-[110%]"
        }`}
      >
        {/* header */}
        <div className="flex items-start justify-between px-6 pt-6">
          <h2 className="text-3xl font-black leading-none tracking-tighter text-[#1a1410]">
            Your bag <span className="text-[#1a1410]/30">{count}</span>
          </h2>
          <button
            onClick={closeCart}
            aria-label="Close bag"
            className="flex cursor-pointer items-center justify-center rounded-full bg-black/5 p-3.5 text-[#1a1410] transition-all duration-200 hover:bg-black/10 active:scale-95"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* free delivery */}
        <div className="mx-6 mt-5 rounded-2xl bg-black/[0.04] px-4 py-3.5">
          <p className="text-sm font-semibold text-[#1a1410]">
            {unlocked
              ? "Free delivery unlocked"
              : `Add €${FREE_AT - subtotal} more for free delivery`}
          </p>
          <div className="mt-2.5 overflow-hidden rounded-full bg-black/5">
            <div
              className="rounded-full border-t-[6px] border-[#bfd89a] transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* items */}
        <div
          data-lenis-prevent
          className="min-h-0 flex-1 overflow-y-auto px-6 py-5"
        >
          {lines.length === 0 ? (
            <p className="py-16 text-center text-lg text-[#1a1410]/50">
              Your bag is empty.
            </p>
          ) : (
            <ul className="space-y-5">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="flex gap-4">
                  <div className="relative flex aspect-[4/5] shrink-0 basis-[104px] items-end justify-center overflow-hidden rounded-2xl bg-[#eee8e0] p-2">
                    <ProductImage
                      slot={l.product!.slot}
                      col={l.product!.col}
                      style={{ height: l.product!.slot === "shoe" ? "40%" : "88%" }}
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <p className="truncate text-lg font-semibold text-[#1a1410]">
                        {l.product!.name}
                      </p>
                      <p className="shrink-0 text-lg font-semibold text-[#1a1410]">
                        €{l.product!.price * l.qty}
                      </p>
                    </div>
                    <p className="text-[#1a1410]/50">Size {l.size}</p>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center rounded-full border border-black/10 bg-white/60">
                        <button
                          aria-label="Decrease"
                          onClick={() => setQty(l.slug, l.size, l.qty - 1)}
                          className="cursor-pointer rounded-full px-3.5 py-2.5 text-[#1a1410] transition-colors hover:bg-black/5"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M5 12h14" />
                          </svg>
                        </button>
                        <span className="min-w-6 text-center font-semibold text-[#1a1410]">
                          {l.qty}
                        </span>
                        <button
                          aria-label="Increase"
                          onClick={() => setQty(l.slug, l.size, l.qty + 1)}
                          className="cursor-pointer rounded-full px-3.5 py-2.5 text-[#1a1410] transition-colors hover:bg-black/5"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                        </button>
                      </div>
                      <button
                        onClick={() => remove(l.slug, l.size)}
                        className="cursor-pointer text-sm text-[#1a1410]/50 underline underline-offset-4 transition-colors hover:text-[#1a1410]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* footer */}
        <div className="border-t border-black/10 px-6 pb-6 pt-5">
          <div className="flex items-center justify-between">
            <p className="text-xl font-semibold text-[#1a1410]">Subtotal</p>
            <p className="text-xl font-semibold text-[#1a1410]">€{subtotal}</p>
          </div>
          <p className="mt-2 text-sm text-[#1a1410]/50">
            Taxes and delivery are worked out at checkout.
          </p>
          <button
            onClick={goToCheckout}
            disabled={lines.length === 0}
            className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1a1410] py-5 text-lg font-semibold text-white transition-transform duration-200 hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
          >
            Checkout
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </aside>
    </div>
  );
}