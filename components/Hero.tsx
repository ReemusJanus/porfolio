import { ArrowUpRight, Mail } from "lucide-react";
import { profile, glance } from "@/app/data";
import CvMenu from "./CvMenu";
import Globe from "./Globe";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-36 sm:pt-44 lg:pb-32">
      {/* Ambient light */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-30%] h-[900px] w-[1200px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(110,168,254,0.16),transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(200,214,236,0.04)_1px,transparent_1px)] bg-[size:calc(100%/6)_100%] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <div className="container-luxe relative">
        <div style={{ animationDelay: "0s" }} className="rise mb-10 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.02] px-4 py-1.5 text-[12px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-live animate-pulseDot" />
            Open to opportunities · Available from 2 January 2027
          </span>
          <span className="inline-flex items-center rounded-full border border-accent/25 bg-accent/[0.06] px-4 py-1.5 text-[12px] text-accentlight">
            Relocating to EU · GCC · Singapore · Malaysia
          </span>
        </div>

        <div className="grid gap-16 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <div>
            <p style={{ animationDelay: "0.1s" }} className="rise eyebrow mb-6">
              {profile.title}
            </p>
            <h1 style={{ animationDelay: "0.18s" }}
              className="rise font-serif text-[3.6rem] leading-[0.95] tracking-[-0.02em] text-ink sm:text-[5.5rem] lg:text-[7rem]"
            >
              Reemus
              <br />
              <span className="metal-text animate-shimmer italic">Janus J</span>
            </h1>
            <p style={{ animationDelay: "0.3s" }} className="rise mt-10 max-w-xl font-serif text-[1.7rem] leading-snug text-ink/90 sm:text-[2rem]">
              {profile.headline}
            </p>
            <p style={{ animationDelay: "0.38s" }} className="rise mt-6 max-w-xl text-[16px] font-light leading-relaxed text-muted">
              {profile.summary}
            </p>

            <div style={{ animationDelay: "0.46s" }} className="rise mt-10 flex flex-wrap items-center gap-3">
              <CvMenu />
              <a href={`mailto:${profile.email}?subject=Opportunity%20for%20Reemus%20Janus%20J`} className="btn-ghost">
                <Mail className="h-4 w-4" strokeWidth={1.6} />
                Email me
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                LinkedIn
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* 3D globe + recruiter dossier */}
          <div style={{ animationDelay: "0.5s" }} className="rise relative">
            <div className="float-3d pointer-events-none relative -mb-16 h-[320px] sm:h-[380px] lg:absolute lg:inset-x-0 lg:bottom-full lg:-mb-24 lg:h-[400px]">
              <Globe className="h-full w-full" />
              <span className="absolute bottom-20 left-0 font-mono text-[10px] uppercase tracking-[0.2em] text-faint sm:bottom-24 lg:bottom-28">
                Relocation routes · from India
              </span>
            </div>
          <aside
            aria-label="At a glance"
            data-tilt="5"
            className="card-luxe relative z-10 overflow-hidden bg-surface/80 backdrop-blur-md"
          >
            <div className="flex items-center justify-between border-b border-line px-7 py-5">
              <span className="eyebrow">At a glance</span>
              <span className="font-mono text-[10px] uppercase tracking-luxe text-faint">For recruiters</span>
            </div>
            <dl className="divide-y divide-line">
              {glance.map((g) => (
                <div key={g.k} className="grid grid-cols-[130px_1fr] gap-4 px-7 py-4">
                  <dt className="text-[12px] uppercase tracking-[0.14em] text-faint">{g.k}</dt>
                  <dd className="text-[14px] text-ink">{g.v}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-line bg-gradient-to-r from-accent/[0.08] to-transparent px-7 py-5">
              <div className="flex flex-wrap gap-2">
                {profile.focus.map((f) => (
                  <span key={f} className="rounded-full border border-accent/25 px-3 py-1 font-mono text-[11px] text-accentlight">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
