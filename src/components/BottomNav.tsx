import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Search, ShoppingBag, User, Heart } from "lucide-react";
import { useShop } from "@/store/shop";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/shop", icon: Search, label: "Shop" },
  { to: "/wishlist", icon: Heart, label: "Wish" },
  { to: "/cart", icon: ShoppingBag, label: "Cart" },
  { to: "/login", icon: User, label: "Account" },
] as const;

export function BottomNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { count } = useShop();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-around px-2 py-2">
        {items.map((it) => {
          const active = path === it.to;
          return (
            <Link
              key={it.to}
              to={it.to}
              className={cn(
                "relative flex flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[10px] font-medium transition",
                active ? "text-brand" : "text-muted-foreground"
              )}
            >
              <it.icon className="h-5 w-5" />
              {it.label}
              {it.to === "/cart" && count > 0 && (
                <span className="absolute right-1 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[9px] font-semibold text-primary-foreground">
                  {count}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
