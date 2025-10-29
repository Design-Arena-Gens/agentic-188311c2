export function Footer() {
  return (
    <footer className="mx-auto w-[min(1100px,92%)] pb-12 pt-6 text-xs uppercase tracking-[0.35em] text-charcoal/50">
      <div className="flex flex-col gap-4 border-t border-charcoal/15 pt-6 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Maison Livia. All rights reserved.</p>
        <div className="flex flex-wrap gap-6 text-[0.65rem]">
          <a href="#" className="transition hover:text-charcoal">
            Privacy Charter
          </a>
          <a href="#" className="transition hover:text-charcoal">
            Atelier Care
          </a>
          <a href="#" className="transition hover:text-charcoal">
            Careers
          </a>
          <a href="#" className="transition hover:text-charcoal">
            Press
          </a>
        </div>
      </div>
    </footer>
  );
}
