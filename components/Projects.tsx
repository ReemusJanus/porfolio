import { projects } from "@/app/data";

export default function Projects() {
  return (
    <section id="projects" className="border-t border-line bg-base py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <div className="label-eyebrow text-signal">03 — builds</div>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">
            Shipped systems
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((p) => (
            <div
              key={p.name}
              className="flex flex-col rounded border border-line bg-panel p-6 transition-colors hover:border-signal/50"
            >
              <div className="label-eyebrow text-faint">{p.tag}</div>
              <h3 className="mt-2 font-display text-lg font-semibold text-ink">{p.name}</h3>
              <ul className="mt-4 flex-1 space-y-2">
                {p.points.map((point, i) => (
                  <li key={i} className="flex gap-2 text-[13px] leading-relaxed text-muted">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-signaldim" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-line bg-panelhi px-2 py-0.5 font-mono text-[10px] text-faint"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
