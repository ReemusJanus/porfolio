import { skills } from "@/app/data";

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line bg-base py-20">
      <div className="section-reveal mx-auto max-w-6xl px-6">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <div className="label-eyebrow text-signal">02 — stack</div>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">
              Tools in rotation
            </h2>
          </div>
          <div className="hidden font-mono text-xs text-faint sm:block">
            {skills.reduce((n, g) => n + g.items.length, 0)} services configured
          </div>
        </div>

        <div className="glass-panel grid gap-px overflow-hidden rounded-xl sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div key={group.category} className="bg-base/30 p-5 transition-colors duration-300 hover:bg-signal/[0.055]">
              <div className="font-mono text-[11px] uppercase tracking-widest text-faint">
                {group.category}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-line bg-panelhi px-2 py-1 font-mono text-[11px] text-muted"
                  >
                    {item}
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
