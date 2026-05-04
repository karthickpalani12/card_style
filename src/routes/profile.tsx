import { createFileRoute, Link } from "@tanstack/react-router";
import { Package, MapPin, Heart, Settings, LogOut } from "lucide-react";
import { useShop } from "@/store/shop";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/profile")({ component: Profile });

const orders = [
  { id: "LM-2841", date: "Apr 24, 2026", total: 434, status: "Delivered", items: 2 },
  { id: "LM-2710", date: "Mar 12, 2026", total: 165, status: "Delivered", items: 1 },
  { id: "LM-2655", date: "Feb 02, 2026", total: 289, status: "Delivered", items: 1 },
];

const addresses = [
  { label: "Home", line1: "12 Rue de la Paix", line2: "75002 Paris, France", default: true },
  { label: "Studio", line1: "84 Hoxton Square", line2: "London N1 6NN, UK" },
];

function Profile() {
  const { wishlist } = useShop();
  const wished = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-brand">Lumière Circle · Gold</p>
          <h1 className="mt-1 font-display text-4xl font-semibold md:text-5xl">Hello, Eloïse</h1>
          <p className="mt-1 text-sm text-muted-foreground">eloise@lumiere.com · Member since 2024</p>
        </div>
        <Link to="/login" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:bg-secondary">
          <LogOut className="h-4 w-4" /> Sign out
        </Link>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          { icon: Package, label: "Orders", value: orders.length },
          { icon: Heart, label: "Wishlist", value: wished.length },
          { icon: MapPin, label: "Addresses", value: addresses.length },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <s.icon className="h-5 w-5 text-brand" />
            <div className="mt-4 font-display text-3xl font-semibold">{s.value}</div>
            <div className="text-sm text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold">Order history</h2>
        <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr><th className="p-4">Order</th><th className="p-4">Date</th><th className="p-4">Items</th><th className="p-4">Total</th><th className="p-4">Status</th></tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-border">
                  <td className="p-4 font-medium">{o.id}</td>
                  <td className="p-4 text-muted-foreground">{o.date}</td>
                  <td className="p-4">{o.items}</td>
                  <td className="p-4 font-medium">${o.total}</td>
                  <td className="p-4"><span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand">{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold">Saved addresses</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {addresses.map((a) => (
            <div key={a.label} className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <div className="flex items-center gap-2">
                <div className="font-medium">{a.label}</div>
                {a.default && <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">Default</span>}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{a.line1}<br />{a.line2}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl font-semibold">Wishlist</h2>
          <Link to="/wishlist" className="text-sm text-muted-foreground hover:text-foreground">View all →</Link>
        </div>
        {wished.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">Your wishlist is empty. Tap the heart on any product to save it.</p>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {wished.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>
    </div>
  );
}
