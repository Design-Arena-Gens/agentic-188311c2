import { testimonials } from "@/data/content";

export function Testimonials() {
  return (
    <section
      className="section-shell mx-auto w-[min(1100px,92%)] px-8 py-16 md:px-14 md:py-20"
      aria-labelledby="testimonial-title"
    >
      <div className="section-gradient" aria-hidden="true" />
      <div className="relative z-10 space-y-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-charcoal/60">
              Revered globally
            </p>
            <h2 id="testimonial-title" className="font-display text-4xl text-charcoal md:text-[2.9rem]">
              Words from our patrons.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-charcoal/70">
            Our maison collaborates with clients across Paris, Kyoto, and New York, nurturing garments for decades through atelier care programs.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.id}
              className="flex h-full flex-col gap-6 rounded-[2.25rem] border border-white/70 bg-white/80 p-8 text-sm leading-relaxed text-charcoal/75 shadow-card backdrop-blur-xl"
            >
              <p className="text-lg font-medium text-charcoal">“{testimonial.quote}”</p>
              <div className="mt-auto text-xs uppercase tracking-[0.35em] text-charcoal/60">
                <p>{testimonial.name}</p>
                <p className="pt-1 text-[0.7rem] tracking-[0.4em] text-charcoal/50">
                  {testimonial.role}
                </p>
              </div>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
