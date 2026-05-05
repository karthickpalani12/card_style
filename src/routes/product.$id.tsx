import { createFileRoute, Link, useNavigate, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { products } from "@/data/products";
import { useShop } from "@/store/shop";
import { Star, Heart, Truck, ShieldCheck, RefreshCcw, Minus, Plus } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$id")({
  component: ProductPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-md py-32 text-center">
      <h1 className="font-display text-4xl">Product not found</h1>
      <Link to="/shop" search={{ category: undefined }} className="mt-4 inline-block text-brand underline">Back to shop</Link>
    </div>
  ),
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { addToCart, wishlist, toggleWish } = useShop();
  const navigate = useNavigate();
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);
  const wished = wishlist.includes(product.id);
  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
      <nav className="mb-6 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Home</Link> / <Link to="/shop" search={{ category: product.category }} className="hover:text-foreground">{product.category}</Link> / <span className="text-foreground">{product.name}</span>
      </nav>
      <div className="grid gap-8 md:grid-cols-2 md:gap-14">
        <div>
          <div className="group overflow-hidden rounded-3xl bg-secondary aspect-square">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
          </div>
          <div className="mt-3 grid grid-cols-4 gap-3">
            {[product.image, product.image, product.image, product.image].map((img, i) => (
              <div key={i} className="overflow-hidden rounded-xl bg-secondary aspect-square">
                <img src={img} alt="" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">{product.brand}</p>
          <h1 className="mt-2 font-display text-3xl font-semibold md:text-5xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1 text-sm">
              <Star className="h-4 w-4 fill-current text-foreground" /> {product.rating}
              <span className="text-muted-foreground">({product.reviews} reviews)</span>
            </div>
          </div>
          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl font-semibold">${product.price}</span>
            {product.originalPrice && (
              <>
                <span className="text-base text-muted-foreground line-through">${product.originalPrice}</span>
                <span className="rounded-full bg-sale/10 px-2 py-0.5 text-xs font-semibold text-sale">
                  Save ${product.originalPrice - product.price}
                </span>
              </>
            )}
          </div>
          <p className="mt-5 text-muted-foreground">{product.description}</p>

          <div className="mt-7">
            <h4 className="mb-2 text-sm font-semibold">Color</h4>
            <div className="flex gap-2">
              {product.colors.map((c) => (
                <button key={c} onClick={() => setColor(c)} aria-label={c}
                  className={cn("h-9 w-9 rounded-full border-2 transition", color === c ? "border-foreground" : "border-transparent")}>
                  <span className="block h-full w-full rounded-full border border-border" style={{ background: c }} />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <h4 className="text-sm font-semibold">Size</h4>
              <button className="text-xs text-muted-foreground underline">Size guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} onClick={() => setSize(s)}
                  className={cn(
                    "min-w-12 rounded-full border px-4 py-2 text-sm transition",
                    size === s ? "border-foreground bg-foreground text-background" : "border-border hover:bg-secondary"
                  )}>{s}</button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <div className="flex items-center rounded-full border border-border">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3"><Minus className="h-4 w-4" /></button>
              <span className="w-8 text-center text-sm font-medium">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="p-3"><Plus className="h-4 w-4" /></button>
            </div>
            <button
              onClick={() => { for (let i = 0; i < qty; i++) addToCart(product, size, color); }}
              className="flex-1 rounded-full border border-foreground bg-background py-3.5 text-sm font-medium hover:bg-secondary"
            >Add to cart</button>
            <button onClick={() => toggleWish(product.id)} className="rounded-full border border-border p-3.5" aria-label="Wishlist">
              <Heart className={cn("h-5 w-5", wished && "fill-sale text-sale")} />
            </button>
          </div>
          <button
            onClick={() => { for (let i = 0; i < qty; i++) addToCart(product, size, color); navigate({ to: "/checkout" }); }}
            className="mt-3 w-full rounded-full bg-foreground py-3.5 text-sm font-medium text-background hover:opacity-90"
          >Buy now</button>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
            <div className="flex flex-col items-center gap-1 text-center"><Truck className="h-5 w-5" /> Free shipping over $100</div>
            <div className="flex flex-col items-center gap-1 text-center"><RefreshCcw className="h-5 w-5" /> 30-day returns</div>
            <div className="flex flex-col items-center gap-1 text-center"><ShieldCheck className="h-5 w-5" /> Authentic guarantee</div>
          </div>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="mb-6 font-display text-2xl font-semibold md:text-3xl">You might also like</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {related.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
