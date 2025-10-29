import Image from "next/image";
import { journalEntries } from "@/data/content";

export function Journal() {
  return (
    <section
      id="journal"
      className="mx-auto w-[min(1100px,92%)] space-y-10"
      aria-labelledby="journal-title"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-charcoal/60">Maison Journal</p>
          <h2 id="journal-title" className="font-display text-4xl text-charcoal md:text-[2.9rem]">
            Stories from the atelier.
          </h2>
        </div>
        <a
          href="#visit"
          className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-charcoal transition hover:border-charcoal/40"
        >
          Subscribe to the Gazette <span aria-hidden>↗</span>
        </a>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {journalEntries.map((entry) => (
          <article
            key={entry.id}
            className="group flex h-full flex-col overflow-hidden rounded-[2.25rem] border border-white/60 bg-white/80 shadow-card backdrop-blur-xl"
          >
            <div className="relative aspect-[5/4] overflow-hidden">
              <Image
                src={entry.image}
                alt={entry.title}
                fill
                sizes="(min-width: 1024px) 30vw, 90vw"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute left-0 top-0 rounded-br-3xl bg-charcoal/85 px-4 py-2 text-xs uppercase tracking-[0.35em] text-sand">
                {entry.readingTime}
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-4 px-6 py-8">
              <h3 className="font-display text-xl text-charcoal">{entry.title}</h3>
              <p className="text-sm leading-relaxed text-charcoal/70">{entry.excerpt}</p>
              <a
                href="#"
                className="mt-auto inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-charcoal/70 transition hover:text-charcoal"
              >
                Continue reading <span aria-hidden>↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
