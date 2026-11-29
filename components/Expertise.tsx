import { skills, principles } from "@/app/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Expertise() {
  return (
    <section id="expertise" className="py-28 sm:py-36">
      <div className="container-luxe">
        <SectionHeading
          index="III."
          eyebrow="Expertise"
          title={
            <>
              A complete toolkit, used <em className="metal-text pr-1">in production</em>, not just in tutorials.
            </>
          }
        />

        <div className="grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g, i) => (
            <Reveal key={g.category} delay={(i % 4) * 0.06} className="h-full bg-onyx">
              <div className="group h-full p-7 transition-colors duration-500 hover:bg-surface">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-2xl text-ink">{g.category}</h3>
                  <span className="font-mono text-[10px] text-faint transition-colors group-hover:text-accent">
                    {String(g.items.length).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-6 space-y-2">
                  {g.items.map((s) => (
                    <li key={s} className="flex items-center gap-3 text-[14px] font-light text-muted">
                      <span className="h-px w-3 bg-accent/40" aria-hidden />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-10">
          <Reveal>
            <span className="eyebrow">How I work</span>
          </Reveal>
          <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="border-t border-line pt-6">
                  <div className="font-mono text-[11px] text-sky">0{i + 1}</div>
                  <h3 className="mt-3 font-serif text-3xl text-ink">{p.title}</h3>
                  <p className="mt-3 max-w-md text-[15px] font-light leading-relaxed text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
