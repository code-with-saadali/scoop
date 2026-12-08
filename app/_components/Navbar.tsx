// Navbar.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "./CartContext";
import CartDrawer from "./CartDrawer";

const links = [
  { label: "Shop", href: "/shop" },
  { label: "New in", href: "/new" },
  { label: "Looks", href: "/looks" },
];

const delays = ["delay-75", "delay-150", "delay-200"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-5 pt-5 sm:px-10">
        <div className="relative mx-auto max-w-[1550px]">
          <nav
            className={`pointer-events-auto flex items-center justify-between rounded-full px-5 py-2.5 backdrop-blur-xl transition-all duration-300 ease-out ${
              scrolled || open
                ? "bg-white/80 shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
                : "bg-white/60 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
            }`}
          >
            {/* Logo */}
            <Link
              href="/"
              onClick={() => setOpen(false)}
              aria-label="Scoop — home"
              className="transition-opacity duration-200 hover:opacity-70"
            >
              <Image
                src="/logo-trimmed.png"
                alt="Scoop"
                width={1842}
                height={379}
                priority
                className="h-5 w-auto sm:h-6"
              />
            </Link>

            {/* Links (desktop) */}
            <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 md:flex">
              {links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="relative py-1 text-lg text-[#1a1410]/60 transition-colors duration-300 hover:text-[#1a1410] after:absolute after:inset-x-0 after:-bottom-0.5 after:origin-left after:scale-x-0 after:border-b-2 after:border-[#1a1410] after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                href="/search"
                aria-label="Search"
                onClick={() => setOpen(false)}
                className="flex cursor-pointer items-center justify-center rounded-full bg-black/5 p-3 text-[#1a1410] transition-all duration-200 hover:bg-black/10 active:scale-95"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </Link>

              <button
                onClick={() => {
                  setOpen(false);
                  openCart();
                }}
                aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}
                className="relative flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1a1410] p-3 text-white transition-all duration-200 hover:scale-[1.03] active:scale-95 sm:gap-3 sm:py-1.5 sm:pl-5 sm:pr-1.5 sm:text-lg"
              >
                {/* Bag icon — mobile */}
                <svg
                  className="sm:hidden"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 8h12l-1 12H7L6 8Z" />
                  <path d="M9 8a3 3 0 0 1 6 0" />
                </svg>
                {/* Label — desktop */}
                <span className="hidden text-base font-semibold sm:inline sm:text-lg">
                  Bag
                </span>
                {/* Count: badge on mobile, pill on desktop */}
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e4ecbf] px-1 text-xs font-semibold leading-none text-[#1a1410] sm:static sm:h-auto sm:min-w-0 sm:px-3 sm:py-1 sm:text-base">
                  {count}
                </span>
              </button>

              {/* Hamburger (mobile only) */}
              <button
                aria-label="Menu"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="flex cursor-pointer items-center justify-center rounded-full bg-black/5 p-3 text-[#1a1410] transition-all duration-200 hover:bg-black/10 active:scale-95 md:hidden"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className={`transition-transform duration-300 ${
                    open ? "rotate-90" : "rotate-0"
                  }`}
                >
                  {open ? (
                    <path d="M6 6l12 12M18 6L6 18" />
                  ) : (
                    <>
                      <path d="M4 7h16" />
                      <path d="M4 12h16" />
                      <path d="M4 17h16" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </nav>

          {/* Mobile dropdown menu */}
          <ul
            aria-hidden={!open}
            className={`absolute inset-x-0 top-full mt-2 origin-top overflow-hidden rounded-3xl bg-white/85 p-2 shadow-[0_12px_40px_rgba(0,0,0,0.1)] backdrop-blur-xl transition-all duration-300 ease-out md:hidden ${
              open
                ? "pointer-events-auto visible translate-y-0 scale-100 opacity-100"
                : "pointer-events-none invisible -translate-y-2 scale-95 opacity-0"
            }`}
          >
            {links.map((l, i) => (
              <li
                key={l.label}
                className={`transition-all duration-300 ease-out ${
                  open
                    ? `translate-y-0 opacity-100 ${delays[i]}`
                    : "-translate-y-1 opacity-0 delay-0"
                }`}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-5 py-3 text-lg font-medium text-[#1a1410]/80 transition-colors duration-200 hover:bg-black/5 hover:text-[#1a1410]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <CartDrawer />
    </>
  );
}
