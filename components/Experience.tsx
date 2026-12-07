import { experience } from "@/app/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="py-28 sm:py-36">
      <div className="container-luxe">
        <SectionHeading
          index="I."
          eyebrow="Experience"
          title={
            <>
              Four and a half years of <em className="metal-text pr-1">production</em> ownership.
            </>
          }
          intro="From junior Linux and AWS administration to running a multi-tenant platform end to end: infrastructure, pipelines, security and on-call."
        />

        <div className="space-y-6">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.05}>
              <article data-tilt="3" className="card-luxe card-luxe-hover grid gap-10 p-8 sm:p-10 lg:grid-cols-[300px_1fr] lg:gap-14">
                <header>
                  <div className="font-mono text-[11px] uppercase tracking-luxe text-faint">{job.period}</div>
                  <h3 className="mt-4 font-serif text-4xl leading-tight text-ink">{job.company}</h3>
                  <div className="mt-2 text-[15px] text-accentlight">{job.role}</div>
                  {i === 0 && (
                    <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-live/30 bg-live/[0.06] px-3 py-1 text-[11px] text-live">
                      <span className="h-1.5 w-1.5 rounded-full bg-live animate-pulseDot" />
                      Current role
                    </span>
                  )}
                  <p className="mt-6 text-[13px] leading-relaxed text-faint">{job.context}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {job.highlights.map((h) => (
                      <span key={h} className="rounded-full border border-accent/25 bg-accent/[0.05] px-3 py-1 text-[11px] text-accentlight">
                        {h}
                      </span>
                    ))}
                  </div>
                </header>

                <div>
                  <ul className="space-y-4">
                    {job.points.map((p, j) => (
                      <li key={j} className="grid grid-cols-[28px_1fr] text-[15px] font-light leading-relaxed text-muted">
                        <span className="pt-[3px] font-mono text-[10px] text-accent/70">{String(j + 1).padStart(2, "0")}</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
                    {job.stack.map((s) => (
                      <span key={s} className="chip">{s}</span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
