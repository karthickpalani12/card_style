import { createFileRoute, Link } from "@tanstack/react-router";
import { useShop } from "@/store/shop";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/wishlist")({ component: Wishlist });

function Wishlist() {
  const { wishlist } = useShop();
  const items = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <h1 className="font-display text-4xl font-semibold md:text-5xl">Wishlist</h1>
      <p className="mt-1 text-sm text-muted-foreground">{items.length} saved {items.length === 1 ? "piece" : "pieces"}</p>
      {items.length === 0 ? (
        <div className="mt-16 text-center">
          <Heart className="mx-auto h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-muted-foreground">Save your favorites by tapping the heart icon.</p>
          <Link to="/shop" search={{ category: undefined }} className="mt-6 inline-flex rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background">
            Discover products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
