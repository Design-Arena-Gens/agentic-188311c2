import Image from "next/image";

export function AtelierExperience() {
  return (
    <section
      id="atelier"
      className="mx-auto w-[min(1100px,92%)] grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center"
      aria-labelledby="atelier-title"
    >
      <div className="section-shell relative overflow-hidden px-10 py-16 md:px-14">
        <div className="section-gradient" aria-hidden="true" />
        <div className="relative z-10 flex flex-col gap-6 text-charcoal">
          <p className="text-xs uppercase tracking-[0.45em] text-charcoal/60">
            The Maison Experience
          </p>
          <h2 id="atelier-title" className="font-display text-4xl leading-tight md:text-[2.9rem]">
            Bespoke fittings shaped by narrative.
          </h2>
          <p className="text-sm leading-relaxed text-charcoal/70">
            Begin with a conversation amid archival sketches and swatches. Our couturières map posture, note gesture, and tailor each piece to harmonise with your daily ritual. Every commission includes a lifetime atelier care plan and seasonal recalibration.
          </p>
          <ul className="grid gap-4 text-sm text-charcoal/75 md:grid-cols-2">
            <li className="rounded-3xl border border-white/60 bg-white/80 px-5 py-4 shadow-sm">
              <p className="text-xs uppercase tracking-[0.35em] text-charcoal">01</p>
              <p className="pt-1 font-medium">Private silhouette study & sketch review</p>
            </li>
            <li className="rounded-3xl border border-white/60 bg-white/80 px-5 py-4 shadow-sm">
              <p className="text-xs uppercase tracking-[0.35em] text-charcoal">02</p>
              <p className="pt-1 font-medium">Muslin fitting with couture adjustments</p>
            </li>
            <li className="rounded-3xl border border-white/60 bg-white/80 px-5 py-4 shadow-sm">
              <p className="text-xs uppercase tracking-[0.35em] text-charcoal">03</p>
              <p className="pt-1 font-medium">Hand finishing & artisan signature</p>
            </li>
            <li className="rounded-3xl border border-white/60 bg-white/80 px-5 py-4 shadow-sm">
              <p className="text-xs uppercase tracking-[0.35em] text-charcoal">04</p>
              <p className="pt-1 font-medium">Lifetime atelier care membership</p>
            </li>
          </ul>
          <a
            href="#visit"
            className="inline-flex w-max items-center gap-2 rounded-full border border-charcoal/15 bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-sand transition hover:bg-cacao"
          >
            Arrange a consultation
            <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
      <div className="relative flex flex-col gap-6">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/70 shadow-card">
          <Image
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80"
            alt="Tailor measuring a bespoke jacket"
            width={1200}
            height={1500}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="grid gap-4 rounded-[2.5rem] border border-white/70 bg-white/85 px-6 py-8 text-sm leading-relaxed text-charcoal/75 shadow-card">
          <p className="text-xs uppercase tracking-[0.45em] text-charcoal">Sustainability Index</p>
          <p>
            92% of the maison collection utilises regenerative cotton or cruelty-free silk. Our ateliers operate on 100% renewable energy and offset each bespoke order with reforestation projects in the Loire Valley.
          </p>
          <div className="flex gap-2 text-xs uppercase tracking-[0.4em] text-charcoal/60">
            <span>Regenerative Fibres</span>
            <span>Closed-loop Dyes</span>
            <span>Zero Overproduction</span>
          </div>
        </div>
      </div>
    </section>
  );
}
