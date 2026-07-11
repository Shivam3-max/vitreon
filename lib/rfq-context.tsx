"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type RfqItem = {
  sku: string;
  name: string;
  variant: string;
  qty: number;
};

type RfqContextValue = {
  items: RfqItem[];
  count: number;
  add: (item: Omit<RfqItem, "qty">, qty?: number) => void;
  remove: (sku: string, variant: string) => void;
  setQty: (sku: string, variant: string, qty: number) => void;
  clear: () => void;
};

const RfqContext = createContext<RfqContextValue | null>(null);

const STORAGE_KEY = "vitreon-rfq-v1";

export function RfqProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<RfqItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* corrupted storage — start fresh */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable */
    }
  }, [items, hydrated]);

  const add = useCallback((item: Omit<RfqItem, "qty">, qty = 1) => {
    setItems((prev) => {
      const i = prev.findIndex(
        (p) => p.sku === item.sku && p.variant === item.variant
      );
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + qty };
        return next;
      }
      return [...prev, { ...item, qty }];
    });
  }, []);

  const remove = useCallback((sku: string, variant: string) => {
    setItems((prev) =>
      prev.filter((p) => !(p.sku === sku && p.variant === variant))
    );
  }, []);

  const setQty = useCallback((sku: string, variant: string, qty: number) => {
    setItems((prev) =>
      prev.map((p) =>
        p.sku === sku && p.variant === variant
          ? { ...p, qty: Math.max(1, qty) }
          : p
      )
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      add,
      remove,
      setQty,
      clear,
    }),
    [items, add, remove, setQty, clear]
  );

  return <RfqContext.Provider value={value}>{children}</RfqContext.Provider>;
}

export function useRfq() {
  const ctx = useContext(RfqContext);
  if (!ctx) throw new Error("useRfq must be used within RfqProvider");
  return ctx;
}
