"use client";

import Link from "next/link";
import { bgFor, getProduct } from "../_components/catalog";
import { useCart } from "../_components/CartContext";
import ProductImage from "../_components/ProductImage";

const FREE_OVER = 200;
const DELIVERY = 9;

export default function BagPage() {
  const { items, setQty, remove, total, ready } = useCart();
  const delivery = total === 0 || total >= FREE_OVER ? 0 : DELIVERY;
  const grand = total + delivery;

  return (
    <>
      <main className="min-h-screen px-5 pb-20 pt-28 sm:px-10 sm:pt-36">
        <div className="mx-auto max-w-[1550px]">
          <h1 className="mb-8 text-3xl font-black tracking-tighter text-[#1a1410] sm:mb-10 sm:text-5xl">
            Your bag
          </h1>

          {!ready ? null : items.length === 0 ? (
            <div className="rounded-[2rem] bg-[#f3efe8] p-10 text-center sm:p-16">
              <p className="text-xl font-semibold text-[#1a1410]">
                Your bag is empty.
              </p>
              <p className="mt-2 text-[#1a1410]/60">
                Spin the reels and scoop a look you love.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex h-12 items-center rounded-full bg-[#1a1410] px-7 text-base font-semibold text-white transition-transform hover:scale-[1.03]"
              >
                Start shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
              {/* Items */}
              <ul className="space-y-4">
                {items.map((it) => {
                  const product = getProduct(it.slug);
                  return (
                    <li
                      key={`${it.slug}-${it.size}`}
                      className="flex gap-4 rounded-3xl bg-white p-3 shadow-[0_8px_30px_rgba(0,0,0,0.04)] sm:p-4"
                    >
                      <Link
                        href={`/product/${it.slug}`}
                        className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl sm:h-28 sm:w-28"
                        style={{
                          backgroundColor: product ? bgFor(product) : "#eee",
                        }}
                      >
                        <ProductImage
                          slot={it.slot}
                          col={it.col}
                          style={{ height: it.slot === "shoe" ? "42%" : "78%" }}
                        />
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              href={`/product/${it.slug}`}
                              className="block truncate font-semibold text-[#1a1410] hover:underline"
                            >
                              {it.name}
                            </Link>
                            <p className="text-sm text-[#1a1410]/50">
                              {it.color} · Size {it.size}
                            </p>
                          </div>
                          <p className="shrink-0 font-semibold text-[#1a1410]">
                            €{it.price * it.qty}
                          </p>
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-3">
                          <div className="flex h-10 items-center rounded-full bg-[#1a1410]/5 px-1.5">
                            <button
                              onClick={() =>
                                setQty(it.slug, it.size, it.qty - 1)
                              }
                              aria-label="Decrease quantity"
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-lg font-semibold hover:bg-black/5"
                            >
                              −
                            </button>
                            <span className="w-7 text-center text-sm font-semibold">
                              {it.qty}
                            </span>
                            <button
                              onClick={() =>
                                setQty(it.slug, it.size, it.qty + 1)
                              }
                              aria-label="Increase quantity"
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-lg font-semibold hover:bg-black/5"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => remove(it.slug, it.size)}
                            className="cursor-pointer text-sm font-semibold text-[#1a1410]/50 transition-colors hover:text-[#1a1410]"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Summary */}
              <aside className="h-fit rounded-[2rem] bg-[#f3efe8] p-6 sm:p-8 lg:sticky lg:top-28">
                <h2 className="text-xl font-black tracking-tight text-[#1a1410]">
                  Summary
                </h2>
                <dl className="mt-5 space-y-3 text-[#1a1410]/70">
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
                  {delivery > 0 && (
                    <p className="text-sm text-[#1a1410]/50">
                      Add €{FREE_OVER - total} more for free delivery.
                    </p>
                  )}
                </dl>
                <div className="mt-5 flex justify-between border-t border-[#1a1410]/10 pt-5 text-lg font-black text-[#1a1410]">
                  <span>Total</span>
                  <span>€{grand}</span>
                </div>
                <Link
                  href="/checkout"
                  className="mt-6 flex h-14 items-center justify-center rounded-full bg-[#1a1410] text-base font-semibold text-white transition-transform hover:scale-[1.02] active:scale-95"
                >
                  Checkout
                </Link>
                <Link
                  href="/shop"
                  className="mt-3 block text-center text-sm font-semibold text-[#1a1410]/60 hover:text-[#1a1410]"
                >
                  Continue shopping
                </Link>
              </aside>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
