import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useShop } from "@/store/shop";
import { useState } from "react";
import { CreditCard, Smartphone, Banknote, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/checkout")({ component: Checkout });

function Checkout() {
  const { cart, subtotal } = useShop();
  const navigate = useNavigate();
  const [pay, setPay] = useState<"card" | "upi" | "cod">("card");
  const tax = subtotal * 0.08;
  const shipping = subtotal > 100 ? 0 : 12;
  const total = subtotal + tax + shipping;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <h1 className="font-display text-4xl font-semibold md:text-5xl">Checkout</h1>
      <form onSubmit={(e) => { e.preventDefault(); alert("Order placed! ✨"); navigate({ to: "/profile" }); }} className="mt-8 grid gap-10 lg:grid-cols-[1fr_400px]">
        <div className="space-y-8">
          <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-xl font-semibold">Contact</h2>
            <input required type="email" placeholder="Email address" className="mt-4 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground" />
          </section>
          <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-xl font-semibold">Shipping address</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <input required placeholder="First name" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground" />
              <input required placeholder="Last name" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground" />
              <input required placeholder="Street address" className="sm:col-span-2 rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground" />
              <input required placeholder="City" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground" />
              <input required placeholder="Postal code" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground" />
              <input required placeholder="Country" className="sm:col-span-2 rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground" />
            </div>
          </section>
          <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-xl font-semibold">Payment</h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {([
                { id: "card", icon: CreditCard, label: "Card" },
                { id: "upi", icon: Smartphone, label: "UPI" },
                { id: "cod", icon: Banknote, label: "Cash on delivery" },
              ] as const).map((m) => (
                <button type="button" key={m.id} onClick={() => setPay(m.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-xl border px-4 py-3 text-sm transition",
                    pay === m.id ? "border-foreground bg-secondary" : "border-border"
                  )}>
                  <m.icon className="h-4 w-4" /> {m.label}
                  {pay === m.id && <Check className="ml-auto h-4 w-4 text-brand" />}
                </button>
              ))}
            </div>
            {pay === "card" && (
              <div className="mt-4 grid gap-3">
                <input placeholder="Card number" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground" />
                <div className="grid grid-cols-2 gap-3">
                  <input placeholder="MM / YY" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground" />
                  <input placeholder="CVC" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground" />
                </div>
              </div>
            )}
            {pay === "upi" && <input placeholder="yourname@upi" className="mt-4 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm" />}
          </section>
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-card p-6 shadow-card lg:sticky lg:top-24">
          <h3 className="font-display text-xl font-semibold">Order summary</h3>
          <ul className="mt-4 space-y-3">
            {cart.map((i) => (
              <li key={i.product.id + i.size} className="flex gap-3 text-sm">
                <div className="h-14 w-12 overflow-hidden rounded-lg bg-secondary"><img src={i.product.image} alt="" className="h-full w-full object-cover" /></div>
                <div className="flex-1">
                  <div className="font-medium">{i.product.name}</div>
                  <div className="text-xs text-muted-foreground">Qty {i.qty} · {i.size}</div>
                </div>
                <div>${(i.product.price * i.qty).toFixed(2)}</div>
              </li>
            ))}
          </ul>
          <div className="my-4 border-t border-border" />
          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>${subtotal.toFixed(2)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Tax</dt><dd>${tax.toFixed(2)}</dd></div>
            <div className="mt-3 flex justify-between border-t border-border pt-3 font-semibold"><dt>Total</dt><dd>${total.toFixed(2)}</dd></div>
          </dl>
          <button type="submit" className="mt-6 w-full rounded-full bg-foreground py-3.5 text-sm font-medium text-background hover:opacity-90">
            Place order
          </button>
          <Link to="/cart" className="mt-3 block text-center text-xs text-muted-foreground">Back to bag</Link>
        </aside>
      </form>
    </div>
  );
}
