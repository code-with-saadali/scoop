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
  const paused = useRef(false); // hover pause
  const dragging = useRef(false);
  const xRef = useRef(0); // current offset
  const startX = useRef(0); // offset when the drag began
  const startPointer = useRef(0); // pointer x when the drag began
  const moved = useRef(0); // max distance moved during the drag

  const mod = (n: number, m: number) => (m > 0 ? ((n % m) + m) % m : 0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let last = performance.now();
    let raf = 0;

    const loop = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      if (!paused.current && !dragging.current && !reduce) {
        const half = el.scrollWidth / 2;
        xRef.current = mod(xRef.current + speed * dt, half);
        el.style.transform = `translate3d(${-xRef.current}px,0,0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [speed]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = track.current;
    if (!el) return;
    dragging.current = true;
    moved.current = 0;
    startPointer.current = e.clientX;
    startX.current = xRef.current;
    el.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = track.current;
    if (!el || !dragging.current) return;
    const delta = e.clientX - startPointer.current;
    moved.current = Math.max(moved.current, Math.abs(delta));
    const half = el.scrollWidth / 2;
    xRef.current = mod(startX.current - delta, half);
    el.style.transform = `translate3d(${-xRef.current}px,0,0)`;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = track.current;
    dragging.current = false;
    el?.releasePointerCapture?.(e.pointerId);
  };

  // If the pointer actually dragged, swallow the click so a card link
  // doesn't navigate on release.
  const onClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (moved.current > 6) {
      e.preventDefault();
      e.stopPropagation();
      moved.current = 0;
    }
  };

  return (
    <div
      className="relative cursor-grab overflow-hidden pb-6 active:cursor-grabbing"
      style={{ touchAction: "pan-y" }}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={onClickCapture}
      onDragStart={(e) => e.preventDefault()}
    >
      <div ref={track} className="flex w-max select-none will-change-transform">
        {children}
        <div className="contents" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
