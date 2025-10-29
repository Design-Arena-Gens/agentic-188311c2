import Image from "next/image";
import { featuredProducts } from "@/data/content";

export function ProductShowcase() {
  return (
    <section
      aria-labelledby="featured-products"
      className="section-shell mx-auto w-[min(1100px,92%)] px-8 py-16 md:px-14 md:py-20"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-charcoal/60">
            Featured Capsule
          </p>
          <h2 id="featured-products" className="font-display text-4xl text-charcoal md:text-[2.9rem]">
            The Equinox Edit
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-charcoal/65">
          An interplay of texture and structure. Discover Maison signatures ranging from silk eveningwear to modular day pieces, all finished with lifetime atelier care.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {featuredProducts.map((product) => (
          <article
            key={product.id}
            className="group flex h-full flex-col overflow-hidden rounded-[2.25rem] border border-white/70 bg-white/80 shadow-card backdrop-blur-xl"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(min-width: 1024px) 30vw, 90vw"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
              <div className="absolute left-0 top-0 flex items-center gap-3 px-5 py-4 text-xs uppercase tracking-[0.35em] text-sand">
                <span className="rounded-full border border-white/40 bg-white/20 px-4 py-1 backdrop-blur">
                  {product.category}
                </span>
                {product.badge && (
                  <span className="rounded-full border border-sand/30 bg-cacao/80 px-4 py-1">
                    {product.badge}
                  </span>
                )}
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-5 px-6 py-8">
              <div className="space-y-2">
                <h3 className="font-display text-2xl text-charcoal">{product.name}</h3>
                <p className="text-sm leading-relaxed text-charcoal/70">
                  {product.description}
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 text-sm font-semibold uppercase tracking-[0.35em] text-charcoal">
                <span>{product.price}</span>
                <a
                  href="#visit"
                  className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.4em] text-charcoal/70 transition hover:text-charcoal"
                >
                  Reserve
                  <span aria-hidden>↗</span>
                </a>
              </div>
              <div className="flex gap-2 pt-3">
                {product.palette.map((color) => (
                  <span
                    key={color}
                    style={{ backgroundColor: color }}
                    className="h-2 w-full rounded-full"
                  />
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
