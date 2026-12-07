import { regions, profile } from "@/app/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Relocation() {
  return (
    <section id="relocation" className="border-t border-line bg-surface/30 py-28 sm:py-36">
      <div className="container-luxe">
        <SectionHeading
          index="V."
          eyebrow="Global mobility"
          title={
            <>
              Ready to relocate. <em className="metal-text pr-1">Ready to start.</em>
            </>
          }
          intro="I am actively pursuing roles in the European Union, the GCC, Singapore and Malaysia. Here is what hiring teams usually need to know up front."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {regions.map((r, i) => (
            <Reveal key={r.name} delay={(i % 2) * 0.08} className="h-full">
              <article data-tilt="5" className="card-luxe card-luxe-hover h-full p-8 sm:p-10">
                <div className="flex items-start justify-between gap-6">
                  <h3 className="font-serif text-4xl text-ink">{r.name}</h3>
                  <span className="mt-2 shrink-0 rounded-full border border-live/30 bg-live/[0.06] px-3 py-1 text-[11px] text-live">
                    Open to relocate
                  </span>
                </div>
                <p className="mt-3 text-[14px] text-faint">{r.places}</p>
                <dl className="mt-8 space-y-5 border-t border-line pt-6">
                  <div className="grid gap-1 sm:grid-cols-[130px_1fr] sm:gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">Work permit</dt>
                    <dd className="text-[14px] text-ink">{r.permit}</dd>
                  </div>
                  <div className="grid gap-1 sm:grid-cols-[130px_1fr] sm:gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">Time zone</dt>
                    <dd className="text-[14px] font-light text-muted">{r.overlap}</dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <div className="card-luxe grid gap-6 p-8 sm:grid-cols-4 sm:p-10">
            {[
              ["Available from", "2 January 2027"],
              ["Work authorisation", "Employer sponsorship required"],
              ["Based in", "India · " + profile.timezone],
              ["Experience", profile.experience],
            ].map(([k, v]) => (
              <div key={k}>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">{k}</div>
                <div className="mt-2 font-serif text-2xl text-ink">{v}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
