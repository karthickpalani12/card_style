import { createFileRoute, Link } from "@tanstack/react-router";
import { useShop } from "@/store/shop";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/cart")({ component: CartPage });

function CartPage() {
  const { cart, updateQty, removeFromCart, subtotal } = useShop();
  const tax = subtotal * 0.08;
  const shipping = subtotal > 100 || subtotal === 0 ? 0 : 12;
  const total = subtotal + tax + shipping;

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground" />
        <h1 className="mt-4 font-display text-3xl font-semibold">Your bag is empty</h1>
        <p className="mt-2 text-muted-foreground">Discover pieces you'll love.</p>
        <Link to="/shop" search={{ category: undefined }} className="mt-6 inline-flex rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <h1 className="font-display text-4xl font-semibold md:text-5xl">Shopping bag</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <ul className="space-y-4">
          {cart.map((item) => (
            <li key={item.product.id + item.size + item.color} className="flex gap-4 rounded-2xl border border-border bg-card p-4 shadow-card">
              <div className="h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-secondary">
                <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{item.product.brand}</p>
                    <Link to="/product/$id" params={{ id: item.product.id }} className="font-medium hover:underline">{item.product.name}</Link>
                    <p className="mt-1 text-xs text-muted-foreground">Size {item.size} · <span className="inline-block h-2.5 w-2.5 translate-y-0.5 rounded-full border border-border" style={{ background: item.color }} /></p>
                  </div>
                  <div className="font-semibold">${(item.product.price * item.qty).toFixed(2)}</div>
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-border">
                    <button className="p-2" onClick={() => updateQty(item.product.id, item.qty - 1)}><Minus className="h-3 w-3" /></button>
                    <span className="w-8 text-center text-sm">{item.qty}</span>
                    <button className="p-2" onClick={() => updateQty(item.product.id, item.qty + 1)}><Plus className="h-3 w-3" /></button>
                  </div>
                  <button onClick={() => removeFromCart(item.product.id)} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl border border-border bg-card p-6 shadow-card lg:sticky lg:top-24">
          <h3 className="font-display text-xl font-semibold">Order summary</h3>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>${subtotal.toFixed(2)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Tax</dt><dd>${tax.toFixed(2)}</dd></div>
            <div className="my-3 border-t border-border" />
            <div className="flex justify-between text-base font-semibold"><dt>Total</dt><dd>${total.toFixed(2)}</dd></div>
          </dl>
          <Link to="/checkout" className="mt-6 block w-full rounded-full bg-foreground py-3.5 text-center text-sm font-medium text-background hover:opacity-90">
            Checkout
          </Link>
          <Link to="/shop" search={{ category: undefined }} className="mt-3 block text-center text-xs text-muted-foreground hover:text-foreground">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}
