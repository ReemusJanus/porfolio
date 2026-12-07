import { education, certifications } from "@/app/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="py-28 sm:py-36">
      <div className="container-luxe">
        <SectionHeading
          index="VI."
          eyebrow="Education & credentials"
          title={
            <>
              A <em className="metal-text pr-1">Master&apos;s</em> in Computer Applications, backed by practice.
            </>
          }
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.08} className="h-full">
              <article data-tilt="7" className="card-luxe h-full p-8">
                <div className="font-mono text-[11px] uppercase tracking-luxe text-faint">{e.period}</div>
                <h3 className="mt-6 font-serif text-[1.75rem] leading-tight text-ink">{e.degree}</h3>
                <div className="mt-3 text-[14px] text-accentlight">{e.school}</div>
                <div className="mt-1 text-[13px] text-faint">{e.level}</div>
              </article>
            </Reveal>
          ))}
          {certifications.map((c) => (
            <Reveal key={c.name} delay={0.16} className="h-full">
              <article data-tilt="7" className="card-luxe h-full border-accent/25 bg-gradient-to-br from-accent/[0.08] to-transparent p-8">
                <div className="font-mono text-[11px] uppercase tracking-luxe text-accent">Certification</div>
                <h3 className="mt-6 font-serif text-[1.75rem] leading-tight text-ink">{c.name}</h3>
                <div className="mt-3 text-[14px] text-accentlight">{c.issuer}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
