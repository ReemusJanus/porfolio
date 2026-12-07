import { caseStudies } from "@/app/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function Node({ title, sub, accent = false }: { title: string; sub?: string; accent?: boolean }) {
  return (
    <div
      className={`rounded-xl border px-4 py-3 ${
        accent ? "border-accent/40 bg-accent/[0.07]" : "border-line bg-white/[0.02]"
      }`}
    >
      <div className={`text-[13px] ${accent ? "text-accentlight" : "text-ink"}`}>{title}</div>
      {sub && <div className="mt-0.5 font-mono text-[10px] leading-snug text-faint">{sub}</div>}
    </div>
  );
}

function Arrow({ vertical = false }: { vertical?: boolean }) {
  return vertical ? (
    <div aria-hidden className="mx-auto h-6 w-px bg-gradient-to-b from-accent/60 to-accent/10" />
  ) : (
    <div aria-hidden className="hidden h-px flex-1 self-center bg-gradient-to-r from-accent/60 to-accent/10 md:block" />
  );
}

function Architecture() {
  return (
    <figure data-tilt="4" className="card-luxe overflow-hidden" aria-label="Architecture of the Sodisys multi-tenant ERP platform">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <span className="font-mono text-[10px] uppercase tracking-luxe text-faint">Platform architecture</span>
        <span className="font-mono text-[10px] uppercase tracking-luxe text-accent">AWS · High availability</span>
      </div>

      <div className="space-y-5 p-6">
        {/* Delivery lane */}
        <div>
          <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-faint">Delivery</div>
          <div className="grid gap-2 md:flex md:items-stretch md:gap-3">
            <Node title="GitHub Actions · Jenkins" sub="OIDC, no static keys" />
            <Arrow />
            <Node title="Security gates" sub="Trivy · SonarQube · ZAP · Snyk" />
            <Arrow />
            <Node title="Blue-green · Canary" sub="automated rollback" accent />
          </div>
        </div>

        <Arrow vertical />

        {/* Runtime lane */}
        <div className="rounded-2xl border border-dashed border-accent/25 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">Runtime · VPC</span>
            <span className="font-mono text-[10px] text-faint">Terraform-provisioned</span>
          </div>
          <div className="grid gap-2 md:grid-cols-[1fr_auto_1.4fr_auto_1fr] md:items-center md:gap-3">
            <div className="space-y-2">
              <Node title="Route 53 · TLS" />
              <Node title="Application LB" sub="public subnets" />
            </div>
            <span aria-hidden className="hidden font-mono text-accent/60 md:block">→</span>
            <div className="rounded-xl border border-accent/40 bg-accent/[0.05] p-3">
              <div className="text-[13px] text-accentlight">Amazon EKS</div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-line bg-onyx/60 px-2.5 py-2 text-center">
                  <div className="font-serif text-2xl text-ink">11</div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-faint">Node.js services</div>
                </div>
                <div className="rounded-lg border border-line bg-onyx/60 px-2.5 py-2 text-center">
                  <div className="font-serif text-2xl text-ink">2</div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-faint">React frontends</div>
                </div>
              </div>
              <div className="mt-2 font-mono text-[10px] text-faint">HPA · Cluster Autoscaler · private subnets</div>
            </div>
            <span aria-hidden className="hidden font-mono text-accent/60 md:block">→</span>
            <div className="space-y-2">
              <Node title="1,000+ RDS databases" sub="isolated per tenant" accent />
              <Node title="Secrets Manager · IAM" sub="least privilege" />
            </div>
          </div>
        </div>

        <Arrow vertical />

        {/* Ops lane */}
        <div className="grid gap-2 md:grid-cols-2 md:gap-3">
          <div>
            <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-faint">Observability</div>
            <Node title="Prometheus · Grafana · Loki" sub="CloudWatch Logs Insights → Alertmanager → Slack" />
          </div>
          <div>
            <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-faint">Resilience</div>
            <Node title="Automated backups" sub="S3 lifecycle · MinIO replication" />
          </div>
        </div>
      </div>
      <figcaption className="border-t border-line px-6 py-4 text-[12px] text-faint">
        Simplified view of the production platform I operate at Sodisys.
      </figcaption>
    </figure>
  );
}

export default function Work() {
  return (
    <section id="work" className="border-t border-line bg-surface/30 py-28 sm:py-36">
      <div className="container-luxe">
        <SectionHeading
          index="II."
          eyebrow="Selected work"
          title={
            <>
              Systems that run <em className="metal-text pr-1">quietly</em>, so the business doesn&apos;t notice them.
            </>
          }
        />

        {/* Flagship */}
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">Flagship · Sodisys</span>
            <h3 className="mt-5 font-serif text-4xl leading-tight text-ink sm:text-5xl">
              Multi-tenant ERP platform on Amazon EKS
            </h3>
            <dl className="mt-10 space-y-8">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-luxe text-faint">The challenge</dt>
                <dd className="mt-3 text-[15px] font-light leading-relaxed text-muted">
                  Keep 11 microservices, two frontends and more than 1,000 isolated tenant databases secure, highly available
                  and safe to release.
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-luxe text-faint">What I own</dt>
                <dd className="mt-3 text-[15px] font-light leading-relaxed text-muted">
                  Terraform for the whole AWS footprint, EKS operations and autoscaling, CI/CD with security gates,
                  observability and alerting, secrets and IAM, and backup and recovery.
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-luxe text-faint">The outcome</dt>
                <dd className="mt-4 grid grid-cols-3 gap-4">
                  {[
                    ["99.9%", "uptime"],
                    ["−40%", "deploy time"],
                    ["−60%+", "critical vulns"],
                  ].map(([v, l]) => (
                    <div key={l} className="border-l border-accent/30 pl-4">
                      <div className="font-serif text-3xl text-ink">{v}</div>
                      <div className="mt-1 text-[12px] text-faint">{l}</div>
                    </div>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={0.1}>
            <Architecture />
          </Reveal>
        </div>

        {/* Case studies */}
        <div className="mt-24 grid gap-6 lg:grid-cols-3">
          {caseStudies.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.08} className="h-full">
              <article data-tilt="7" className="card-luxe card-luxe-hover flex h-full flex-col p-8">
                <div className="flex items-baseline justify-between">
                  <span className="pop-3d font-serif text-4xl italic text-accent/80">{c.index}</span>
                  <span className="font-mono text-[10px] uppercase tracking-luxe text-faint">{c.kicker}</span>
                </div>
                <h3 className="mt-8 font-serif text-[1.75rem] leading-tight text-ink">{c.name}</h3>
                <div className="mt-6 flex-1 space-y-4 text-[14px] font-light leading-relaxed text-muted">
                  <p><span className="text-ink">Problem.</span> {c.problem}</p>
                  <p><span className="text-ink">Approach.</span> {c.approach}</p>
                  <p><span className="text-accentlight">Result.</span> {c.outcome}</p>
                </div>
                <div className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
                  {c.tech.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
