export function VisitAndNewsletter() {
  return (
    <section
      id="visit"
      className="mx-auto w-[min(1100px,92%)] grid gap-8 md:grid-cols-[1.1fr_0.9fr]"
      aria-labelledby="visit-title"
    >
      <div className="section-shell relative overflow-hidden px-8 py-12 md:px-12 md:py-16">
        <div className="section-gradient" aria-hidden="true" />
        <div className="relative z-10 space-y-5 text-charcoal">
          <p className="text-xs uppercase tracking-[0.45em] text-charcoal/60">Visit the Maison</p>
          <h2 id="visit-title" className="font-display text-4xl leading-tight md:text-[2.6rem]">
            12 Rue du Cherche-Midi, Paris.
          </h2>
          <p className="text-sm leading-relaxed text-charcoal/70">
            Atelier visits are available by appointment Tuesday through Saturday. Request a private salon preview, wardrobe archival service, or bespoke silhouette consultation.
          </p>
          <dl className="grid gap-4 text-xs uppercase tracking-[0.35em] text-charcoal/60 md:grid-cols-2">
            <div>
              <dt>Studio Hours</dt>
              <dd className="pt-1 text-sm normal-case tracking-normal text-charcoal/75">
                Tue – Sat, 10:00 – 18:00
              </dd>
            </div>
            <div>
              <dt>Private Showings</dt>
              <dd className="pt-1 text-sm normal-case tracking-normal text-charcoal/75">
                Thursdays & Fridays, by invitation
              </dd>
            </div>
          </dl>
          <a
            href="mailto:atelier@maisonlivia.com"
            className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-sand transition hover:bg-cacao"
          >
            Reserve your fitting <span aria-hidden>↗</span>
          </a>
        </div>
      </div>

      <div className="section-shell relative overflow-hidden px-8 py-12 md:px-10">
        <div className="section-gradient" aria-hidden="true" />
        <div className="relative z-10 space-y-6 text-charcoal">
          <p className="text-xs uppercase tracking-[0.45em] text-charcoal/60">Quarterly Gazette</p>
          <h3 className="font-display text-3xl">Receive atelier dispatches.</h3>
          <p className="text-sm leading-relaxed text-charcoal/70">
            Invitations to salon previews, sustainability reports, and seasonal lookbook releases. We share only four letters annually.
          </p>
          <form className="space-y-4" aria-label="Newsletter subscription form">
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs uppercase tracking-[0.35em] text-charcoal/60">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@domain.com"
                className="w-full rounded-2xl border border-charcoal/15 bg-white/80 px-4 py-3 text-sm text-charcoal shadow-inner outline-none transition focus:border-charcoal/40 focus:ring-2 focus:ring-charcoal/20"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full border border-charcoal/15 bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-sand transition hover:bg-cacao"
            >
              Join the Gazette
            </button>
          </form>
          <p className="text-[0.65rem] leading-relaxed text-charcoal/50">
            By subscribing you accept our privacy charter. We value restraint and will never share your details with any third parties.
          </p>
        </div>
      </div>
    </section>
  );
}
