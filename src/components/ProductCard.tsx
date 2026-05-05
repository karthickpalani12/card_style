import { Link } from "@tanstack/react-router";
import { Heart, Star } from "lucide-react";
import type { Product } from "@/data/products";
import { useShop } from "@/store/shop";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWish } = useShop();
  const wished = wishlist.includes(product.id);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <Link
      to="/product/$id"
      params={{ id: product.id }}
      className="group block"
    >
      <div className="relative overflow-hidden rounded-2xl bg-secondary/50 aspect-[4/5]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-sale px-2.5 py-1 text-[11px] font-semibold text-primary-foreground">
            -{discount}%
          </span>
        )}
        <button
          onClick={(e) => { e.preventDefault(); toggleWish(product.id); }}
          className="absolute right-3 top-3 rounded-full bg-background/90 p-2 backdrop-blur transition hover:bg-background"
          aria-label="Wishlist"
        >
          <Heart className={cn("h-4 w-4", wished && "fill-sale text-sale")} />
        </button>
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{product.brand}</p>
          <h3 className="truncate text-sm font-medium">{product.name}</h3>
          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-3 w-3 fill-current" />
            {product.rating} <span>({product.reviews})</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm font-semibold">${product.price}</div>
          {product.originalPrice && (
            <div className="text-xs text-muted-foreground line-through">${product.originalPrice}</div>
          )}
        </div>
      </div>
    </Link>
  );
}
