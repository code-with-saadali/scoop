// CartContext.tsx
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { type Slot } from "./ProductImage";

export type CartItem = {
  slug: string;
  name: string;
  color: string;
  price: number;
  slot: Slot;
  col: number;
  size: string;
  qty: number;
};

type NewItem = Omit<CartItem, "qty">;

type CartCtx = {
  items: CartItem[];
  count: number;
  total: number;
  ready: boolean;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  add: (item: NewItem, qty?: number) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  remove: (slug: string, size: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "scoop-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) {
          // Drop anything that doesn't match the current item shape
          // (e.g. carts saved from an older, incompatible version).
          setItems(
            parsed.filter(
              (x) =>
                x &&
                typeof x.slug === "string" &&
                typeof x.size === "string" &&
                typeof x.price === "number" &&
                typeof x.qty === "number",
            ),
          );
        }
      } catch {}
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items, ready]);

  const add = useCallback((item: NewItem, qty = 1) => {
    setItems((prev) => {
      const i = prev.findIndex(
        (x) => x.slug === item.slug && x.size === item.size,
      );
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + qty };
        return next;
      }
      return [...prev, { ...item, qty }];
    });
    setIsOpen(true);
  }, []);

  const setQty = useCallback((slug: string, size: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((x) => !(x.slug === slug && x.size === size))
        : prev.map((x) =>
            x.slug === slug && x.size === size ? { ...x, qty } : x,
          ),
    );
  }, []);

  const remove = useCallback((slug: string, size: string) => {
    setItems((prev) =>
      prev.filter((x) => !(x.slug === slug && x.size === size)),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartCtx>(
    () => ({
      items,
      count: items.reduce((n, x) => n + x.qty, 0),
      total: items.reduce((s, x) => s + x.price * x.qty, 0),
      ready,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      add,
      setQty,
      remove,
      clear,
    }),
    [items, ready, isOpen, add, setQty, remove, clear],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside <CartProvider>");
  return c;
}
