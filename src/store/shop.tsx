import { createContext, useContext, useState, type ReactNode } from "react";
import type { Product } from "@/data/products";

type CartItem = { product: Product; qty: number; size: string; color: string };
type Ctx = {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (p: Product, size?: string, color?: string) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  toggleWish: (id: string) => void;
  subtotal: number;
  count: number;
};
const ShopCtx = createContext<Ctx | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const addToCart: Ctx["addToCart"] = (p, size, color) =>
    setCart((c) => {
      const s = size ?? p.sizes[0];
      const col = color ?? p.colors[0];
      const found = c.find((i) => i.product.id === p.id && i.size === s && i.color === col);
      if (found) return c.map((i) => (i === found ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { product: p, qty: 1, size: s, color: col }];
    });

  const removeFromCart = (id: string) => setCart((c) => c.filter((i) => i.product.id !== id));
  const updateQty = (id: string, qty: number) =>
    setCart((c) => c.map((i) => (i.product.id === id ? { ...i, qty: Math.max(1, qty) } : i)));
  const toggleWish = (id: string) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  const subtotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <ShopCtx.Provider value={{ cart, wishlist, addToCart, removeFromCart, updateQty, toggleWish, subtotal, count }}>
      {children}
    </ShopCtx.Provider>
  );
}

export const useShop = () => {
  const ctx = useContext(ShopCtx);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
};
