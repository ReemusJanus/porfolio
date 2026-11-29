"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ChevronDown } from "lucide-react";
import { cvs } from "@/app/data";

export default function CvMenu({ variant = "accent", align = "left" }: { variant?: "accent" | "ghost"; align?: "left" | "right" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={variant === "accent" ? "btn-accent" : "btn-ghost"}
      >
        <ArrowDownToLine className="h-4 w-4" strokeWidth={1.6} />
        Download CV
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} strokeWidth={1.6} />
      </button>
      {open && (
        <div
          role="menu"
          className={`absolute z-50 mt-3 w-72 overflow-hidden rounded-2xl border border-linestrong bg-raised/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          <div className="px-3 pb-2 pt-2.5 font-mono text-[10px] uppercase tracking-luxe text-faint">Choose a version</div>
          {cvs.map((cv) => (
            <a
              key={cv.href}
              role="menuitem"
              href={cv.href}
              download
              onClick={() => setOpen(false)}
              className="group flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.04]"
            >
              <span>
                <span className="block text-sm text-ink">{cv.label}</span>
                <span className="block text-xs text-faint">{cv.note}</span>
              </span>
              <span className="font-mono text-[10px] text-faint transition-colors group-hover:text-accent">PDF ↓</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
