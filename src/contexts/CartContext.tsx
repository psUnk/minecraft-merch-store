"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { CartItem } from "@/lib/types";
import { getProductById } from "@/lib/catalog";

type CartContextValue = {
  items: CartItem[];
  add: (productId: string, quantity?: number) => void;
  remove: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
  count: number;
  subtotalRub: number;
  hydrated: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "pixelcraft-cart";
const EVENT = "pixelcraft-cart-change";

const EMPTY: CartItem[] = [];
let cachedItems: CartItem[] = EMPTY;
let cachedJson = "[]";

function readItems(): CartItem[] {
  if (typeof window === "undefined") return EMPTY;
  const raw = window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  if (raw === cachedJson) return cachedItems;
  try {
    const parsed: unknown = JSON.parse(raw);
    const items = Array.isArray(parsed)
      ? parsed.filter(
          (x): x is CartItem =>
            typeof x === "object" &&
            x !== null &&
            "productId" in x &&
            typeof (x as CartItem).productId === "string" &&
            typeof (x as CartItem).quantity === "number",
        )
      : [];
    cachedItems = items;
    cachedJson = raw;
    return items;
  } catch {
    cachedItems = EMPTY;
    cachedJson = raw;
    return EMPTY;
  }
}

function writeItems(items: CartItem[]) {
  const json = JSON.stringify(items);
  cachedItems = items;
  cachedJson = json;
  window.localStorage.setItem(STORAGE_KEY, json);
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void): () => void {
  const handler = () => onChange();
  window.addEventListener(EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

function subscribeHydrated(onChange: () => void): () => void {
  // One-shot listener: triggers once after first client render flushes.
  const timeout = setTimeout(onChange, 0);
  return () => clearTimeout(timeout);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore<CartItem[]>(subscribe, readItems, () => EMPTY);

  const hydrated = useSyncExternalStore<boolean>(
    subscribeHydrated,
    () => true,
    () => false,
  );

  const add = useCallback((productId: string, quantity = 1) => {
    const current = readItems();
    const existing = current.find((i) => i.productId === productId);
    const next = existing
      ? current.map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + quantity } : i,
        )
      : [...current, { productId, quantity }];
    writeItems(next);
  }, []);

  const remove = useCallback((productId: string) => {
    writeItems(readItems().filter((i) => i.productId !== productId));
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      writeItems(readItems().filter((i) => i.productId !== productId));
      return;
    }
    writeItems(
      readItems().map((i) => (i.productId === productId ? { ...i, quantity } : i)),
    );
  }, []);

  const clear = useCallback(() => {
    writeItems([]);
  }, []);

  const count = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const subtotalRub = useMemo(
    () =>
      items.reduce((sum, i) => {
        const p = getProductById(i.productId);
        return sum + (p ? p.priceRub * i.quantity : 0);
      }, 0),
    [items],
  );

  const value = useMemo<CartContextValue>(
    () => ({ items, add, remove, setQuantity, clear, count, subtotalRub, hydrated }),
    [items, add, remove, setQuantity, clear, count, subtotalRub, hydrated],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
