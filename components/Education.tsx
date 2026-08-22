import { education, certifications } from "@/app/data";

export default function Education() {
  return (
    <section id="education" className="border-t border-line bg-panel/40 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <div className="label-eyebrow text-signal">04 — education</div>
            <h2 className="mt-2 mb-6 font-display text-2xl font-semibold tracking-tight">
              Education
            </h2>
            <div className="space-y-5">
              {education.map((e) => (
                <div key={e.degree} className="rounded border border-line bg-panel p-5">
                  <div className="font-display text-base font-semibold text-ink">{e.degree}</div>
                  <div className="mt-1 text-sm text-muted">{e.school}</div>
                  <div className="mt-2 font-mono text-xs text-faint">{e.period}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="label-eyebrow text-signal">05 — certifications</div>
            <h2 className="mt-2 mb-6 font-display text-2xl font-semibold tracking-tight">
              Certifications
            </h2>
            <div className="space-y-3">
              {certifications.map((c) => (
                <div
                  key={c}
                  className="flex items-center gap-3 rounded border border-line bg-panel p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-signal/40 bg-signal/10 font-mono text-xs text-signal">
                    ✓
                  </span>
                  <span className="text-sm text-muted">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
