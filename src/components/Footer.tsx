export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
        <div>
          <div className="font-display text-2xl font-semibold">Lumière<span className="text-brand">.</span></div>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Considered fashion for the modern wardrobe. Crafted with care, designed to last.
          </p>
        </div>
        {[
          { title: "Shop", links: ["Women", "Men", "Kids", "Accessories"] },
          { title: "Help", links: ["Shipping", "Returns", "Size guide", "Contact"] },
          { title: "Company", links: ["About", "Sustainability", "Press", "Careers"] },
        ].map((c) => (
          <div key={c.title}>
            <h4 className="text-sm font-semibold">{c.title}</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {c.links.map((l) => (<li key={l}><a className="hover:text-foreground" href="#">{l}</a></li>))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Lumière. All rights reserved.
      </div>
    </footer>
  );
}
