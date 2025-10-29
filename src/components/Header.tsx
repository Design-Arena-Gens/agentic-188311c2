"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const navigation = [
  { name: "Collections", href: "#collections" },
  { name: "Maison", href: "#atelier" },
  { name: "Journal", href: "#journal" },
  { name: "Visit", href: "#visit" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 16);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`sticky top-6 z-50 mx-auto flex w-[min(1100px,92%)] items-center justify-between rounded-full border border-white/60 bg-white/70 px-6 py-4 backdrop-blur-2xl transition-all duration-500 ${
        isScrolled ? "shadow-[0_30px_70px_-40px_rgba(15,15,15,0.55)]" : ""
      }`}
    >
      <Link
        href="#hero"
        aria-label="Maison Livia home"
        className="font-display text-xl uppercase tracking-[0.4em] text-charcoal"
      >
        Maison Livia
      </Link>
      <nav aria-label="Primary navigation" className="hidden items-center gap-10 md:flex">
        {navigation.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="text-sm font-medium tracking-wide text-charcoal/80 transition-colors hover:text-charcoal"
          >
            {item.name}
          </a>
        ))}
      </nav>
      <Link
        href="#atelier"
        className="rounded-full border border-charcoal/15 bg-charcoal px-5 py-2 text-sm font-semibold text-sand-muted transition hover:border-charcoal/40 hover:bg-transparent hover:text-charcoal"
      >
        Book an Atelier
      </Link>
    </header>
  );
}
