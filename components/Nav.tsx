"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import CvMenu from "./CvMenu";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#pipeline", label: "CI/CD" },
  { href: "#expertise", label: "Expertise" },
  { href: "#relocation", label: "Relocation" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled ? "border-b border-line bg-onyx/75 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="container-luxe flex h-[72px] items-center justify-between">
        <a href="#top" className="group flex items-center gap-3" aria-label="Reemus Janus J, back to top">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/40 font-serif text-[15px] text-accentlight transition-colors group-hover:border-accent">
            RJ
          </span>
          <span className="hidden text-[13px] tracking-wide text-muted sm:block">
            Reemus Janus J <span className="text-faint">· DevOps & Cloud</span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[13px] tracking-wide text-muted transition-colors duration-300 hover:text-accentlight">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <CvMenu variant="ghost" align="right" />
          </div>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-onyx/95 backdrop-blur-xl lg:hidden">
          <nav className="container-luxe flex flex-col py-4" aria-label="Mobile">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 font-serif text-2xl text-ink last:border-0"
              >
                {l.label}
              </a>
            ))}
            <div className="pt-4 sm:hidden">
              <CvMenu />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
