"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "Shop all", href: "/shop" },
      { label: "New in", href: "/new" },
      { label: "Looks", href: "/looks" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Delivery & returns", href: "mailto:hello@scoop.store" },
      { label: "Size guide", href: "mailto:hello@scoop.store" },
      { label: "hello@scoop.store", href: "mailto:hello@scoop.store" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Via della Spiga 12", href: "https://maps.google.com" },
      { label: "Milan, Italy", href: "https://maps.google.com" },
      { label: "Mon–Sat, 10–19", href: "https://maps.google.com" },
    ],
  },
];

const socials = [
  {
    label: "Instagram",
    d: "M12 7.5A4.5 4.5 0 1 0 12 16.5 4.5 4.5 0 0 0 12 7.5Zm5-1.2a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM4.5 8A3.5 3.5 0 0 1 8 4.5h8A3.5 3.5 0 0 1 19.5 8v8A3.5 3.5 0 0 1 16 19.5H8A3.5 3.5 0 0 1 4.5 16Z",
  },
  { label: "TikTok", d: "M14 4c.5 2.3 2 3.6 4 3.8v2.5c-1.4 0-2.8-.4-4-1.2v5.4a4.8 4.8 0 1 1-4.8-4.8c.3 0 .5 0 .8.1v2.6a2.3 2.3 0 1 0 1.7 2.2V4Z" },
  { label: "Pinterest", d: "M12 4a7 7 0 0 0-2.6 13.5c-.1-.6-.1-1.5 0-2.1l1-4.1s-.2-.5-.2-1.2c0-1.2.7-2 1.5-2 .7 0 1 .5 1 1.2l-.7 2.8c-.1.6.3 1.1.9 1.1 1.1 0 1.9-1.4 1.9-3.1 0-1.6-1.2-2.8-3-2.8a3.2 3.2 0 0 0-3.3 3.2c0 .6.2 1.1.5 1.4l-.3 1c0 .2-.2.3-.4.2-1-.5-1.5-1.8-1.5-3C7.2 7.3 9 5.6 12.1 5.6c2.6 0 4.6 1.8 4.6 4.3 0 2.6-1.6 4.6-3.9 4.6-.8 0-1.5-.4-1.7-.9l-.5 1.8c-.2.7-.6 1.5-.9 2A7 7 0 1 0 12 4Z" },
];

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setYear(new Date().getFullYear());
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <footer className="w-full">
      <div className="bg-[#1a1410] text-white">
        {/* Newsletter */}
        <section className="px-4 py-20 text-center sm:py-28">
          <h2 className="mx-auto max-w-2xl text-4xl font-black leading-[0.95] tracking-tighter sm:text-5xl">
            Get the
            <br />
            first scoop
          </h2>
          <p className="mx-auto mt-5 max-w-sm text-white/55">
            New drops, early access and the odd secret sale. One email a week,
            never more.
          </p>
          <NewsletterForm />
        </section>

        {/* Footer links */}
        <div className="mx-auto max-w-[1550px] px-5 pb-12 sm:px-8">
          <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-12 sm:grid-cols-4 sm:gap-6">
            <div className="col-span-2 sm:col-span-1">
              <Link
                href="/"
                aria-label="Scoop — home"
                className="inline-block transition-opacity duration-200 hover:opacity-70"
              >
                <Image
                  src="/logo-trimmed.png"
                  alt="Scoop"
                  width={1842}
                  height={379}
                  className="h-6 w-auto [filter:brightness(0)_invert(1)]"
                />
              </Link>
              <p className="mt-3 max-w-xs text-sm text-white/50">
                A playful fashion store in gelato colours. Spin the reels, pick a
                flavour, shop the whole look.
              </p>
            </div>

            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-xs font-bold uppercase tracking-widest text-white/35">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-white/65 transition-colors hover:text-white"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center">
            <p>© {year} Scoop. Made in Milan.</p>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="https://instagram.com"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
