import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { products, brands } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { SlidersHorizontal, Star } from "lucide-react";
import { cn } from "@/lib/utils";

type Search = { category?: "Men" | "Women" | "Kids" | "Accessories" };

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    category: s.category as Search["category"],
  }),
  component: Shop,
});

function Shop() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [maxPrice, setMaxPrice] = useState(400);
  const [brand, setBrand] = useState<string | null>(null);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState<"popularity" | "low" | "high">("popularity");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let r = products.filter((p) =>
      (!category || p.category === category) &&
      p.price <= maxPrice &&
      (!brand || p.brand === brand) &&
      p.rating >= minRating
    );
    if (sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "popularity") r = [...r].sort((a, b) => b.reviews - a.reviews);
    return r;
  }, [category, maxPrice, brand, minRating, sort]);

  const cats = ["All", "Women", "Men", "Kids", "Accessories"] as const;

  const Filters = (
    <div className="space-y-7">
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider">Category</h4>
        <div className="flex flex-wrap gap-2">
          {cats.map((c) => {
            const active = (c === "All" && !category) || c === category;
            return (
              <button
                key={c}
                onClick={() => navigate({ search: { category: c === "All" ? undefined : (c as Search["category"]) } })}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition",
                  active ? "border-foreground bg-foreground text-background" : "border-border hover:bg-secondary"
                )}
              >{c}</button>
            );
          })}
        </div>
      </div>
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider">Max price: ${maxPrice}</h4>
        <input type="range" min={50} max={400} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} className="w-full accent-[var(--brand)]" />
      </div>
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider">Brand</h4>
        <div className="space-y-2">
          {[null, ...brands].map((b) => (
            <label key={b ?? "all"} className="flex cursor-pointer items-center gap-2 text-sm">
              <input type="radio" name="brand" checked={brand === b} onChange={() => setBrand(b)} className="accent-[var(--brand)]" />
              {b ?? "All brands"}
            </label>
          ))}
        </div>
      </div>
      <div>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider">Minimum rating</h4>
        <div className="flex gap-2">
          {[0, 4, 4.5].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={cn(
                "flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs",
                minRating === r ? "border-foreground bg-foreground text-background" : "border-border"
              )}
            >
              <Star className="h-3 w-3 fill-current" /> {r === 0 ? "Any" : r + "+"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold md:text-5xl">{category ?? "All"} <span className="text-muted-foreground">Collection</span></h1>
          <p className="mt-1 text-sm text-muted-foreground">{filtered.length} products</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowFilters(true)} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm md:hidden">
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="rounded-full border border-border bg-background px-4 py-2 text-sm">
            <option value="popularity">Popularity</option>
            <option value="low">Price: Low → High</option>
            <option value="high">Price: High → Low</option>
          </select>
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-[240px_1fr]">
        <aside className="hidden md:block">{Filters}</aside>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>

      {showFilters && (
        <div className="fixed inset-0 z-50 md:hidden" onClick={() => setShowFilters(false)}>
          <div className="absolute inset-0 bg-black/40" />
          <div onClick={(e) => e.stopPropagation()} className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-background p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold">Filters</h3>
              <button onClick={() => setShowFilters(false)} className="text-sm text-muted-foreground">Done</button>
            </div>
            {Filters}
          </div>
        </div>
      )}
    </div>
  );
}
