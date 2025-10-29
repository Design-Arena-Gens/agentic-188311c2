import Image from "next/image";
import { collections } from "@/data/content";

export function CollectionGrid() {
  return (
    <section
      id="collections"
      className="mx-auto w-[min(1100px,92%)] space-y-12"
      aria-labelledby="collections-title"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-charcoal/60">
            Signature Lines
          </p>
          <h2 id="collections-title" className="font-display text-4xl text-charcoal md:text-[2.9rem]">
            Three worlds, one maison.
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-charcoal/65">
          Each collection is cut to order and released in limited capsules across the year. Discover uncompromising craftsmanship spanning eveningwear, tailoring, and modular essentials.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {collections.map((collection) => (
          <article
            key={collection.id}
            className="group relative flex h-full flex-col overflow-hidden rounded-[2.25rem] border border-white/60 bg-white/80 shadow-card backdrop-blur-xl"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={collection.image}
                alt={collection.name}
                fill
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent opacity-90" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 px-6 pb-6 pt-8 text-sand">
                <p className="text-xs uppercase tracking-[0.45em] text-sand/80">
                  {collection.tagline}
                </p>
                <h3 className="font-display text-2xl">{collection.name}</h3>
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-5 px-6 py-8 text-sm leading-relaxed text-charcoal/70">
              <p>{collection.description}</p>
              <a
                href="#hero"
                className="mt-auto inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.4em] text-charcoal transition group-hover:gap-3"
              >
                Discover the line
                <span aria-hidden>↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
