"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "../_components/CartContext";

const FREE_OVER = 200;
const DELIVERY = 9;

function field(label: string, props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-[#1a1410]/70">
        {label}
      </span>
      <input
        {...props}
        className="h-12 w-full rounded-2xl border border-[#1a1410]/10 bg-white px-4 text-[#1a1410] outline-none transition-colors focus:border-[#1a1410]/40"
      />
    </label>
  );
}

export default function CheckoutPage() {
  const { items, total, clear, ready } = useCart();
  const [placed, setPlaced] = useState<{ id: string; total: number } | null>(
    null,
  );

  const delivery = total === 0 || total >= FREE_OVER ? 0 : DELIVERY;
  const grand = total + delivery;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id =
      "G-" + Math.floor(1000 + Math.random() * 9000).toString();
    setPlaced({ id, total: grand });
    clear();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <main className="min-h-screen px-5 pb-20 pt-28 sm:px-10 sm:pt-36">
        <div className="mx-auto max-w-[1550px]">
          {placed ? (
            <div className="mx-auto max-w-lg rounded-[2rem] bg-[#f3efe8] p-10 text-center sm:p-14">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#1a1410] text-white">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="text-3xl font-black tracking-tighter text-[#1a1410] sm:text-4xl">
                Order confirmed
              </h1>
              <p className="mt-3 text-[#1a1410]/65">
                Thanks for scooping a look. Your order{" "}
                <b className="text-[#1a1410]">{placed.id}</b> is on its way — a
                receipt is headed to your inbox.
              </p>
              <p className="mt-4 text-lg font-black text-[#1a1410]">
                Total paid €{placed.total}
              </p>
              <Link
                href="/shop"
                className="mt-7 inline-flex h-12 items-center rounded-full bg-[#1a1410] px-7 text-base font-semibold text-white transition-transform hover:scale-[1.03]"
              >
                Keep shopping
              </Link>
            </div>
          ) : !ready ? null : items.length === 0 ? (
            <div className="rounded-[2rem] bg-[#f3efe8] p-10 text-center sm:p-16">
              <p className="text-xl font-semibold text-[#1a1410]">
                There is nothing to check out.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex h-12 items-center rounded-full bg-[#1a1410] px-7 text-base font-semibold text-white transition-transform hover:scale-[1.03]"
              >
                Start shopping
              </Link>
            </div>
          ) : (
            <>
              <h1 className="mb-8 text-3xl font-black tracking-tighter text-[#1a1410] sm:mb-10 sm:text-5xl">
                Checkout
              </h1>

              <form
                onSubmit={onSubmit}
                className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]"
              >
                <div className="space-y-8">
                  <section>
                    <h2 className="mb-4 text-lg font-black text-[#1a1410]">
                      Contact
                    </h2>
                    {field("Email", {
                      type: "email",
                      required: true,
                      placeholder: "you@email.com",
                    })}
                  </section>

                  <section>
                    <h2 className="mb-4 text-lg font-black text-[#1a1410]">
                      Shipping
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                      {field("First name", { required: true, autoComplete: "given-name" })}
                      {field("Last name", { required: true, autoComplete: "family-name" })}
                    </div>
                    <div className="mt-4">
                      {field("Address", { required: true, autoComplete: "street-address" })}
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      {field("City", { required: true })}
                      {field("Postal code", { required: true })}
                    </div>
                    <div className="mt-4">
                      {field("Country", { required: true, defaultValue: "Italy" })}
                    </div>
                  </section>

                  <section>
                    <h2 className="mb-1 text-lg font-black text-[#1a1410]">
                      Payment
                    </h2>
                    <p className="mb-4 text-sm text-[#1a1410]/50">
                      Demo checkout — no real payment is taken.
                    </p>
                    <div className="space-y-4">
                      {field("Card number", {
                        required: true,
                        inputMode: "numeric",
                        placeholder: "4242 4242 4242 4242",
                        autoComplete: "cc-number",
                      })}
                      <div className="grid grid-cols-2 gap-4">
                        {field("Expiry", { required: true, placeholder: "MM/YY" })}
                        {field("CVC", { required: true, placeholder: "123", inputMode: "numeric" })}
                      </div>
                    </div>
                  </section>
                </div>

                {/* Order summary */}
                <aside className="h-fit rounded-[2rem] bg-[#f3efe8] p-6 sm:p-8 lg:sticky lg:top-28">
                  <h2 className="text-xl font-black tracking-tight text-[#1a1410]">
                    Order
                  </h2>
                  <ul className="mt-4 space-y-2 text-sm">
                    {items.map((it) => (
                      <li
                        key={`${it.slug}-${it.size}`}
                        className="flex justify-between gap-2 text-[#1a1410]/70"
                      >
                        <span className="truncate">
                          {it.qty}× {it.name}{" "}
                          <span className="text-[#1a1410]/40">({it.size})</span>
                        </span>
                        <span className="shrink-0 font-semibold text-[#1a1410]">
                          €{it.price * it.qty}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <dl className="mt-4 space-y-2 border-t border-[#1a1410]/10 pt-4 text-[#1a1410]/70">
                    <div className="flex justify-between">
                      <dt>Subtotal</dt>
                      <dd className="font-semibold text-[#1a1410]">€{total}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Delivery</dt>
                      <dd className="font-semibold text-[#1a1410]">
                        {delivery === 0 ? "Free" : `€${delivery}`}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-4 flex justify-between border-t border-[#1a1410]/10 pt-4 text-lg font-black text-[#1a1410]">
                    <span>Total</span>
                    <span>€{grand}</span>
                  </div>
                  <button
                    type="submit"
                    className="mt-6 flex h-14 w-full cursor-pointer items-center justify-center rounded-full bg-[#1a1410] text-base font-semibold text-white transition-transform hover:scale-[1.02] active:scale-95"
                  >
                    Place order · €{grand}
                  </button>
                  <Link
                    href="/bag"
                    className="mt-3 block text-center text-sm font-semibold text-[#1a1410]/60 hover:text-[#1a1410]"
                  >
                    Back to bag
                  </Link>
                </aside>
              </form>
            </>
          )}
        </div>
      </main>
    </>
  );
}
