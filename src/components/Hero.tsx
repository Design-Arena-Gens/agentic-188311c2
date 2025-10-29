import Image from "next/image";

export function Hero() {
  return (
    <section className="section-shell mx-auto w-[min(1100px,92%)] overflow-hidden" id="hero">
      <div className="section-gradient" aria-hidden="true" />
      <div className="relative z-10 grid gap-10 px-8 py-16 md:grid-cols-[1.25fr_1fr] md:gap-14 md:px-14 md:py-20">
        <div className="flex flex-col gap-8">
          <span className="inline-flex w-max rounded-full border border-charcoal/15 bg-white/65 px-3 py-1 text-xs font-semibold uppercase tracking-[0.45em] text-charcoal/70">
            Maison 2025
          </span>
          <h1 className="font-display text-5xl leading-[1.1] text-charcoal md:text-6xl">
            Couture craftsmanship for the wandering modern romantic.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-charcoal/70">
            Maison Livia blends Parisian tailoring traditions with contemporary silhouettes. Each piece is handcrafted in our rive gauche atelier using traceable natural fibres and ethically sourced trims.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#collections"
              className="inline-flex items-center justify-center rounded-full bg-charcoal px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-sand hover:bg-cacao"
            >
              Explore Collections
            </a>
            <a
              href="#journal"
              className="inline-flex items-center justify-center rounded-full border border-charcoal/15 bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-charcoal hover:border-charcoal/40"
            >
              Read the Journal
            </a>
          </div>
          <div className="flex flex-wrap gap-6 pt-3 text-xs uppercase tracking-[0.4em] text-charcoal/50">
            <span>Made in Paris</span>
            <span>Traceable fibres</span>
            <span>Lifetime Atelier Care</span>
          </div>
        </div>
        <div className="relative isolate flex items-center">
          <div className="absolute -left-10 -top-10 aspect-square w-40 rounded-full bg-blush/55 blur-3xl md:w-56" />
          <div className="absolute -bottom-12 -right-14 aspect-square w-48 rounded-full bg-sky/40 blur-3xl md:w-64" />
          <div className="relative w-full overflow-hidden rounded-[2.5rem] border border-white/70 shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1500&q=80"
              alt="Maison Livia atelier craftswoman"
              width={1200}
              height={1600}
              className="h-full w-full object-cover"
              priority
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-gradient-to-t from-charcoal/90 to-transparent px-6 py-5 text-sand">
              <p className="text-xs uppercase tracking-[0.35em]">The atelier</p>
              <p className="text-sm">
                Each garment is hand finished and signed by the artisan responsible for its final assembly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
