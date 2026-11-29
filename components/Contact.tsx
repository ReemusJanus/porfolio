import { ArrowUpRight, Mail, Phone, Linkedin } from "lucide-react";
import { profile } from "@/app/data";
import Reveal from "./Reveal";
import CvMenu from "./CvMenu";

export default function Contact() {
  const rows = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}?subject=Opportunity%20for%20Reemus%20Janus%20J` },
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, "")}` },
    { icon: Linkedin, label: "LinkedIn", value: profile.linkedin, href: profile.linkedinUrl, external: true },
  ];

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-28 sm:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[-40%] mx-auto h-[700px] w-[1100px] rounded-full bg-[radial-gradient(closest-side,rgba(110,168,254,0.16),transparent)]" />
      <div className="container-luxe relative">
        <Reveal>
          <span className="eyebrow">VII. Contact</span>
          <h2 className="mt-8 max-w-5xl font-serif text-[3.2rem] leading-[0.98] tracking-[-0.02em] text-ink sm:text-[5.5rem]">
            Let&apos;s talk about <em className="metal-text animate-shimmer">your platform.</em>
          </h2>
          <p className="mt-8 max-w-xl text-[17px] font-light leading-relaxed text-muted">
            Hiring for DevOps, Cloud, Platform or SRE roles? Send me a message. I&apos;m based in India (IST), which overlaps
            well with European, Gulf and Asian working hours.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={rows[0].href} className="btn-accent">
              <Mail className="h-4 w-4" strokeWidth={1.6} />
              Start a conversation
            </a>
            <CvMenu variant="ghost" />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-20">
          <div className="grid border-t border-line md:grid-cols-3">
            {rows.map((r, i) => (
              <a
                key={r.label}
                href={r.href}
                {...(r.external ? { target: "_blank", rel: "noreferrer" } : {})}
                className={`group flex items-center justify-between gap-4 border-b border-line py-8 md:border-b-0 ${
                  i > 0 ? "md:border-l md:pl-8" : ""
                } md:pr-8`}
              >
                <span>
                  <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-luxe text-faint">
                    <r.icon className="h-3.5 w-3.5" strokeWidth={1.6} />
                    {r.label}
                  </span>
                  <span className="mt-3 block break-all text-[16px] text-ink transition-colors group-hover:text-accentlight">
                    {r.value}
                  </span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-faint transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" strokeWidth={1.4} />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
