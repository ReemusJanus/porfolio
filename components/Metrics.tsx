import { metrics, marquee } from "@/app/data";
import Reveal from "./Reveal";

export default function Metrics() {
  return (
    <section aria-label="Impact in numbers" className="relative border-y border-line bg-surface/40">
      <div className="container-luxe grid grid-cols-2 lg:grid-cols-4">
        {metrics.map((m, i) => (
          <Reveal
            key={m.label}
            delay={i * 0.08}
            className={`py-12 pr-6 sm:py-16 ${i % 2 === 1 ? "pl-6 border-l border-line" : ""} ${
              i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""
            } ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`}
          >
            <div className="font-serif text-5xl leading-none text-ink sm:text-6xl">
              {m.value}
              <span className="text-sky">{m.suffix}</span>
            </div>
            <div className="mt-4 text-[14px] text-ink">{m.label}</div>
            <div className="mt-1 text-[12px] leading-relaxed text-faint">{m.detail}</div>
          </Reveal>
        ))}
      </div>

      <div className="relative overflow-hidden border-t border-line py-5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="flex items-center gap-12 font-mono text-[12px] uppercase tracking-[0.2em] text-faint">
              {t}
              <span className="text-accent/50">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
