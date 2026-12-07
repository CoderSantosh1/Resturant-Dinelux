"use client";
import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";

export type CartItem = { id: number | string; name: string; price: number; img: string; qty: number };
type CartCtx = {
  items: CartItem[];
  add: (item: Omit<CartItem, "qty">) => void;
  setQty: (id: CartItem["id"], qty: number) => void;
  remove: (id: CartItem["id"]) => void;
  clear: () => void;
  notify: (msg: string) => void;
  count: number;
  subtotal: number;
  ready: boolean;
};

const CartContext = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("dinelux-cart") || "[]");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from localStorage once on mount
      if (Array.isArray(saved)) setItems(saved);
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("dinelux-cart", JSON.stringify(items));
  }, [items, ready]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    const w = window as unknown as { __dlToast?: ReturnType<typeof setTimeout> };
    clearTimeout(w.__dlToast);
    w.__dlToast = setTimeout(() => setToast(null), 2600);
  }, []);

  const add: CartCtx["add"] = (item) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === item.id);
      if (found) return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...item, qty: 1 }];
    });
    notify(`${item.name} added to cart`);
  };
  const setQty: CartCtx["setQty"] = (id, qty) =>
    setItems((prev) => (qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i))));
  const remove: CartCtx["remove"] = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const clear = () => setItems([]);

  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);

  return (
    <CartContext.Provider value={{ items, add, setQty, remove, clear, count, subtotal, notify, ready }}>
      {children}
      <div aria-live="polite" className={`fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-full border border-gold/40 bg-coal px-5 py-3 text-sm text-cream shadow-2xl transition-all duration-300 ${toast ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-4"}`}>
        <span className="mr-2 text-gold">✓</span>
        {toast}
      </div>
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
