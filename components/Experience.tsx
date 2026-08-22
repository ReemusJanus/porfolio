import { experience } from "@/app/data";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line bg-panel/40 py-20">
      <div className="section-reveal mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <div className="label-eyebrow text-signal">01 — log</div>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">
            Experience log
          </h2>
        </div>

        <div className="relative border-l border-line pl-8 sm:pl-10">
          {experience.map((job, idx) => (
            <div key={job.company} className="group relative pb-14 last:pb-0">
              <div className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-signal bg-base transition-shadow duration-300 group-hover:shadow-[0_0_20px_3px_rgba(94,234,212,0.22)] sm:-left-[49px]">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              </div>

              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {job.role} <span className="text-muted">· {job.company}</span>
                </h3>
                <span className="font-mono text-xs text-faint">{job.period}</span>
              </div>

              <ul className="space-y-2.5">
                {job.points.map((point, i) => (
                  <li key={i} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-signaldim" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {idx === 0 && (
                <span className="mt-4 inline-block rounded-full border border-signal/40 bg-signal/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-signal">
                  current
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
