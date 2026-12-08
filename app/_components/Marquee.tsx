// Marquee.tsx
"use client";

import { useEffect, useRef } from "react";

export default function Marquee({
  children,
  speed = 45,
}: {
  children: React.ReactNode;
  speed?: number; // px per second
}) {
  const track = useRef<HTMLDivElement | null>(null);
  const paused = useRef(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = 0;
    let last = performance.now();
    let raf = 0;

    const loop = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      if (!paused.current) {
        const half = el.scrollWidth / 2;
        x = (x + speed * dt) % half;
        el.style.transform = `translate3d(${-x}px,0,0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [speed]);

  return (
    <div
      className="relative overflow-hidden pb-6"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div ref={track} className="flex w-max will-change-transform">
        {children}
        <div className="contents" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}