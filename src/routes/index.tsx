import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Truck, ShieldCheck, RefreshCcw } from "lucide-react";
import hero from "@/assets/hero.jpg";
import catWomen from "@/assets/cat-women.jpg";
import catMen from "@/assets/cat-men.jpg";
import catKids from "@/assets/cat-kids.jpg";
import catAcc from "@/assets/cat-accessories.jpg";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export const Route = createFileRoute("/")({ component: Index });

function Index() {
  const cats = [
    { name: "Women", img: catWomen },
    { name: "Men", img: catMen },
    { name: "Accessories", img: catAcc },
    { name: "Kids", img: catKids },
  ] as const;

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:px-6 md:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" /> New season — up to 30% off
            </span>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
              Quietly bold...<br />
              <span className="text-brand">Effortlessly</span> you...
            </h1>
            <p className="mt-5 max-w-md text-base text-muted-foreground md:text-lg">
              Discover the AW26 edit — considered pieces designed to layer, last, and lift the everyday.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/shop" search={{ category: undefined }} className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-90">
                Shop the edit <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <Link to="/shop" search={{ category: "Women" }} className="rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-secondary">
                Women
              </Link>
            </div>
            <div className="mt-10 grid max-w-md grid-cols-3 gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-2"><Truck className="h-4 w-4" /> Free shipping</div>
              <div className="flex items-center gap-2"><RefreshCcw className="h-4 w-4" /> 30-day returns</div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Authentic</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-brand-soft via-secondary to-background blur-2xl" />
            <div className="overflow-hidden rounded-[2rem] bg-secondary shadow-soft">
              <img src={hero} alt="AW26 collection" width={1536} height={1024} className="h-[460px] w-full object-cover md:h-[620px]" />
            </div>
            <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-border bg-card/95 p-4 shadow-card backdrop-blur md:block">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Bestseller</div>
              <div className="mt-1 font-medium">Camel Wool Overcoat</div>
              <div className="text-sm text-brand">$289 <span className="text-muted-foreground line-through">$360</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">Shop by category</h2>
          <Link to="/shop" search={{ category: undefined }} className="hidden text-sm text-muted-foreground hover:text-foreground md:block">View all →</Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {cats.map((c) => (
            <Link key={c.name} to="/shop" search={{ category: c.name }} className="group relative overflow-hidden rounded-2xl bg-secondary aspect-[3/4]">
              <img src={c.img} alt={c.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="font-display text-xl font-semibold text-white md:text-2xl">{c.name}</div>
                <div className="text-xs text-white/80">Shop now →</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-brand">Trending now</p>
            <h2 className="mt-1 font-display text-3xl font-semibold md:text-4xl">This week's edit</h2>
          </div>
          <Link to="/shop" search={{ category: undefined }} className="hidden text-sm text-muted-foreground hover:text-foreground md:block">All products →</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {products.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Promo strip */}
      <section className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-accent-foreground p-8 text-primary-foreground md:p-14">
          <div className="max-w-xl">
            <h3 className="font-display text-3xl font-semibold md:text-5xl">Members get more.</h3>
            <p className="mt-3 text-primary-foreground/80">Join Lumière Circle for early access, complimentary shipping, and 10% off your first order.</p>
            <Link to="/signup" className="mt-6 inline-flex rounded-full bg-background px-6 py-3 text-sm font-medium text-foreground hover:opacity-90">Become a member</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Truck, ShieldCheck, RefreshCcw } from "lucide-react";
import hero from "@/assets/hero.jpg";
import catWomen from "@/assets/cat-women.jpg";
import catMen from "@/assets/cat-men.jpg";
import catKids from "@/assets/cat-kids.jpg";
import catAcc from "@/assets/cat-accessories.jpg";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export const Route = createFileRoute("/")({ component: Index });

function Index() {
  const cats = [
    { name: "Women", img: catWomen },
    { name: "Men", img: catMen },
    { name: "Accessories", img: catAcc },
    { name: "Kids", img: catKids },
  ] as const;

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:px-6 md:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" /> New season — up to 30% off
            </span>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
              Quietly bold.<br />
              <span className="text-brand">Effortlessly</span> you.
            </h1>
            <p className="mt-5 max-w-md text-base text-muted-foreground md:text-lg">
              Discover the AW26 edit — considered pieces designed to layer, last, and lift the everyday.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/shop" search={{ category: undefined }} className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-90">
                Shop the edit <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <Link to="/shop" search={{ category: "Women" }} className="rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-secondary">
                Women
              </Link>
            </div>
            <div className="mt-10 grid max-w-md grid-cols-3 gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-2"><Truck className="h-4 w-4" /> Free shipping</div>
              <div className="flex items-center gap-2"><RefreshCcw className="h-4 w-4" /> 30-day returns</div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Authentic</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-brand-soft via-secondary to-background blur-2xl" />
            <div className="overflow-hidden rounded-[2rem] bg-secondary shadow-soft">
              <img src={hero} alt="AW26 collection" width={1536} height={1024} className="h-[460px] w-full object-cover md:h-[620px]" />
            </div>
            <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-border bg-card/95 p-4 shadow-card backdrop-blur md:block">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Bestseller</div>
              <div className="mt-1 font-medium">Camel Wool Overcoat</div>
              <div className="text-sm text-brand">$289 <span className="text-muted-foreground line-through">$360</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">Shop by category</h2>
          <Link to="/shop" search={{ category: undefined }} className="hidden text-sm text-muted-foreground hover:text-foreground md:block">View all →</Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {cats.map((c) => (
            <Link key={c.name} to="/shop" search={{ category: c.name }} className="group relative overflow-hidden rounded-2xl bg-secondary aspect-[3/4]">
              <img src={c.img} alt={c.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="font-display text-xl font-semibold text-white md:text-2xl">{c.name}</div>
                <div className="text-xs text-white/80">Shop now →</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-brand">Trending now</p>
            <h2 className="mt-1 font-display text-3xl font-semibold md:text-4xl">This week's edit</h2>
          </div>
          <Link to="/shop" search={{ category: undefined }} className="hidden text-sm text-muted-foreground hover:text-foreground md:block">All products →</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {products.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Promo strip */}
      <section className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-accent-foreground p-8 text-primary-foreground md:p-14">
          <div className="max-w-xl">
            <h3 className="font-display text-3xl font-semibold md:text-5xl">Members get more.</h3>
            <p className="mt-3 text-primary-foreground/80">Join Lumière Circle for early access, complimentary shipping, and 10% off your first order.</p>
            <Link to="/signup" className="mt-6 inline-flex rounded-full bg-background px-6 py-3 text-sm font-medium text-foreground hover:opacity-90">Become a member</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
