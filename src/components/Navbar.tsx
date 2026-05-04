import { Link } from "@tanstack/react-router";
import { Search, ShoppingBag, Heart, User, Menu } from "lucide-react";
import { useShop } from "@/store/shop";
import { categories } from "@/data/products";
import { useState } from "react";

export function Navbar() {
  const { count } = useShop();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 md:px-6">
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          <Menu className="h-5 w-5" />
        </button>
        <Link to="/" className="font-display text-2xl font-semibold tracking-tight">
          Lumière<span className="text-brand">.</span>
        </Link>
        <nav className="ml-8 hidden items-center gap-7 md:flex">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/shop"
              search={{ category: c.slug }}
              className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              {c.name}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-2 lg:flex lg:w-72">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search Lumière"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div className="ml-auto flex items-center gap-1 lg:ml-2">
          <Link to="/wishlist" className="rounded-full p-2 hover:bg-secondary" aria-label="Wishlist">
            <Heart className="h-5 w-5" />
          </Link>
          <Link to="/login" className="rounded-full p-2 hover:bg-secondary" aria-label="Account">
            <User className="h-5 w-5" />
          </Link>
          <Link to="/cart" className="relative rounded-full p-2 hover:bg-secondary" aria-label="Cart">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold text-primary-foreground">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-4 py-3 md:hidden">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/shop"
              search={{ category: c.slug }}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-medium"
            >
              {c.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
