"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#experience", label: "experience" },
  { href: "#skills", label: "skills" },
  { href: "#projects", label: "projects" },
  { href: "#education", label: "education" },
  { href: "#contact", label: "contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled ? "bg-base/65 backdrop-blur-xl border-white/10 shadow-lg shadow-black/10" : "bg-transparent border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-display text-sm font-semibold tracking-tight">
          <span className="h-2 w-2 rounded-full bg-signal animate-pulseDot" aria-hidden />
          RJ<span className="text-signal">.</span>ops
        </a>
        <nav className="hidden gap-8 font-mono text-xs uppercase tracking-widest text-muted sm:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-signal">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="rounded border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-ink backdrop-blur transition-all hover:-translate-y-0.5 hover:border-signal hover:bg-signal/10 hover:text-signal"
        >
          get in touch
        </a>
      </div>
    </header>
  );
}
