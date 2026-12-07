import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Step = { n: string; title: string; body: string; tools: string[]; gate?: string };

const ci: Step[] = [
  { n: "01", title: "Commit & pull request", body: "A developer pushes a branch. Branch protection requires review and green checks before merge.", tools: ["Git", "GitHub"] },
  { n: "02", title: "Build & test", body: "The pipeline installs dependencies, lints and runs unit tests on every push.", tools: ["GitHub Actions", "Jenkins"] },
  { n: "03", title: "Quality gate", body: "Static analysis must pass the quality gate. A failing gate blocks the merge.", tools: ["SonarQube"], gate: "Gate" },
  { n: "04", title: "Containerise & scan", body: "Docker image is built, then scanned for vulnerable OS packages and dependencies.", tools: ["Docker", "Trivy", "Snyk"], gate: "Gate" },
  { n: "05", title: "Publish image", body: "A versioned image is pushed to the registry. CI authenticates to AWS with OIDC, so there are no static keys.", tools: ["AWS IAM", "OIDC"] },
];

const cd: Step[] = [
  { n: "06", title: "Update GitOps repo", body: "CI commits the new image tag to the Helm values in the GitOps repository, which holds the desired state.", tools: ["Helm", "Git"] },
  { n: "07", title: "Argo CD detects drift", body: "Argo CD watches the repo, compares desired state with what is running, and marks the app OutOfSync.", tools: ["Argo CD"] },
  { n: "08", title: "Sync to staging", body: "Argo CD applies the change to staging on EKS, then a dynamic security scan runs against the live app.", tools: ["Amazon EKS", "OWASP ZAP"], gate: "Gate" },
  { n: "09", title: "Progressive release", body: "Production is released blue-green or canary, so only a slice of traffic sees the new version first.", tools: ["Blue-Green", "Canary"] },
  { n: "10", title: "Observe & verify", body: "Dashboards and alerts confirm health. If anything degrades, a Git revert rolls production back.", tools: ["Prometheus", "Grafana", "Alertmanager"] },
];

function Track({ label }: { label: string }) {
  return (
    <div className="relative mb-6 hidden h-px bg-line lg:block" aria-hidden>
      <div className="absolute inset-x-0 -inset-y-px overflow-hidden">
        <div className="h-full w-1/3 animate-flow bg-gradient-to-r from-transparent via-sky to-transparent" />
      </div>
      <span className="absolute -top-3 right-0 bg-onyx pl-3 font-mono text-[10px] uppercase tracking-[0.2em] text-faint">{label}</span>
    </div>
  );
}

function StepCard({ s, i }: { s: Step; i: number }) {
  return (
    <Reveal delay={i * 0.06} className="h-full">
      <article data-tilt="9" className="card-luxe card-luxe-hover relative flex h-full flex-col p-5">
        <div className="flex items-center justify-between">
          <span className="pop-3d flex h-9 w-9 items-center justify-center rounded-full border border-sky/40 bg-sky/[0.08] font-mono text-[11px] text-sky">
            {s.n}
          </span>
          {s.gate && (
            <span className="rounded-full border border-live/30 bg-live/[0.06] px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-live">
              {s.gate}
            </span>
          )}
        </div>
        <h4 className="pop-3d-sm mt-5 font-serif text-[1.45rem] leading-tight text-ink">{s.title}</h4>
        <p className="mt-3 flex-1 text-[13px] font-light leading-relaxed text-muted">{s.body}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {s.tools.map((t) => (
            <span key={t} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[10px] text-accentlight">
              {t}
            </span>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

function GitOpsLoop() {
  return (
    <figure data-tilt="3" className="card-luxe overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <span className="font-mono text-[10px] uppercase tracking-luxe text-faint">GitOps reconciliation loop</span>
        <span className="font-mono text-[10px] uppercase tracking-luxe text-sky">Pull-based · Argo CD</span>
      </div>
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 960 360"
          className="block w-full min-w-[720px]"
          role="img"
          aria-label="CI commits an image tag to the GitOps repo. Argo CD watches the repo, compares it with the live state in Amazon EKS, and syncs the cluster. Drift is corrected automatically, and a Git revert rolls back."
          style={{ fontFamily: "var(--font-sans)" }}
        >
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="#8DB4F0" />
            </marker>
            <marker id="arrMuted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="#6E7B93" />
            </marker>
            <linearGradient id="argo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8DB4F0" stopOpacity=".22" />
              <stop offset="1" stopColor="#8DB4F0" stopOpacity=".04" />
            </linearGradient>
          </defs>

          {/* CI pipeline box */}
          <g>
            <rect x="30" y="40" width="200" height="86" rx="14" fill="rgba(255,255,255,0.02)" stroke="rgba(200,214,236,0.18)" />
            <text x="130" y="76" textAnchor="middle" fill="#E8ECF3" fontSize="16">CI pipeline</text>
            <text x="130" y="100" textAnchor="middle" fill="#6E7B93" fontSize="11" fontFamily="var(--font-mono)">build · test · scan</text>
          </g>

          {/* GitOps repo */}
          <g>
            <rect x="30" y="200" width="200" height="110" rx="14" fill="rgba(255,255,255,0.03)" stroke="rgba(200,214,236,0.28)" />
            <text x="130" y="238" textAnchor="middle" fill="#E8ECF3" fontSize="16">GitOps repo</text>
            <text x="130" y="262" textAnchor="middle" fill="#6E7B93" fontSize="11" fontFamily="var(--font-mono)">Helm values · image tag</text>
            <text x="130" y="286" textAnchor="middle" fill="#8DB4F0" fontSize="11" fontFamily="var(--font-mono)">desired state</text>
          </g>

          {/* Argo CD */}
          <g>
            <rect x="380" y="130" width="210" height="120" rx="18" fill="url(#argo)" stroke="#8DB4F0" strokeOpacity=".6" />
            <text x="485" y="176" textAnchor="middle" fill="#E8ECF3" fontSize="20" fontFamily="var(--font-serif)">Argo CD</text>
            <text x="485" y="202" textAnchor="middle" fill="#A3AEC2" fontSize="11" fontFamily="var(--font-mono)">compare · sync · self-heal</text>
            <text x="485" y="226" textAnchor="middle" fill="#7FD1A8" fontSize="11" fontFamily="var(--font-mono)">● Synced · Healthy</text>
          </g>

          {/* EKS */}
          <g>
            <rect x="730" y="120" width="200" height="140" rx="14" fill="rgba(255,255,255,0.03)" stroke="rgba(200,214,236,0.28)" />
            <text x="830" y="156" textAnchor="middle" fill="#E8ECF3" fontSize="16">Amazon EKS</text>
            <text x="830" y="178" textAnchor="middle" fill="#8DB4F0" fontSize="11" fontFamily="var(--font-mono)">live state</text>
            <rect x="752" y="194" width="72" height="44" rx="8" fill="rgba(11,19,36,0.7)" stroke="rgba(200,214,236,0.14)" />
            <text x="788" y="214" textAnchor="middle" fill="#E8ECF3" fontSize="11">staging</text>
            <text x="788" y="229" textAnchor="middle" fill="#6E7B93" fontSize="9" fontFamily="var(--font-mono)">auto-sync</text>
            <rect x="836" y="194" width="72" height="44" rx="8" fill="rgba(11,19,36,0.7)" stroke="rgba(200,214,236,0.14)" />
            <text x="872" y="214" textAnchor="middle" fill="#E8ECF3" fontSize="11">prod</text>
            <text x="872" y="229" textAnchor="middle" fill="#6E7B93" fontSize="9" fontFamily="var(--font-mono)">canary</text>
          </g>

          {/* Observability */}
          <g>
            <rect x="730" y="296" width="200" height="44" rx="12" fill="rgba(255,255,255,0.02)" stroke="rgba(200,214,236,0.18)" />
            <text x="830" y="323" textAnchor="middle" fill="#A3AEC2" fontSize="11" fontFamily="var(--font-mono)">Prometheus → Slack</text>
          </g>

          {/* Flows */}
          <path d="M130 126 V196" stroke="#8DB4F0" strokeWidth="1.5" fill="none" markerEnd="url(#arr)" className="flow-dash" />
          <text x="142" y="166" fill="#A3AEC2" fontSize="11">commit new tag</text>

          <path d="M232 250 C 300 250, 320 210, 376 200" stroke="#8DB4F0" strokeWidth="1.5" fill="none" markerEnd="url(#arr)" className="flow-dash" />
          <text x="262" y="276" fill="#A3AEC2" fontSize="11">watch / pull</text>

          <path d="M592 175 H 726" stroke="#8DB4F0" strokeWidth="1.5" fill="none" markerEnd="url(#arr)" className="flow-dash" />
          <text x="612" y="164" fill="#A3AEC2" fontSize="11">sync / apply</text>

          <path d="M728 215 H 596" stroke="#6E7B93" strokeWidth="1.2" strokeDasharray="4 5" fill="none" markerEnd="url(#arrMuted)" />
          <text x="612" y="236" fill="#6E7B93" fontSize="11">live state · drift</text>

          <path d="M830 262 V 292" stroke="#6E7B93" strokeWidth="1.2" fill="none" markerEnd="url(#arrMuted)" />

          {/* Self-heal loop */}
          <path d="M455 128 C 440 78, 530 78, 515 124" stroke="#7FD1A8" strokeWidth="1.3" fill="none" markerEnd="url(#arr)" strokeOpacity=".8" />
          <text x="485" y="66" textAnchor="middle" fill="#7FD1A8" fontSize="11">self-heal: drift auto-corrected</text>

          {/* Rollback */}
          <path d="M728 318 C 520 350, 320 340, 232 300" stroke="#6E7B93" strokeWidth="1.2" strokeDasharray="4 5" fill="none" markerEnd="url(#arrMuted)" />
          <text x="480" y="324" textAnchor="middle" fill="#6E7B93" fontSize="11">rollback = git revert</text>
        </svg>
      </div>
      <figcaption className="grid gap-4 border-t border-line px-6 py-5 text-[13px] font-light leading-relaxed text-muted sm:grid-cols-3">
        <p><span className="text-ink">Git is the source of truth.</span> Every change to production is a reviewed commit with history.</p>
        <p><span className="text-ink">Pull, not push.</span> Argo CD runs inside the cluster, so CI never holds cluster credentials.</p>
        <p><span className="text-ink">Easy rollback.</span> Reverting a commit restores the previous known-good state.</p>
      </figcaption>
    </figure>
  );
}

export default function Pipeline() {
  return (
    <section id="pipeline" className="py-28 sm:py-36">
      <div className="container-luxe">
        <SectionHeading
          index="III."
          eyebrow="Delivery roadmap"
          title={
            <>
              From commit to production, <em className="metal-text pr-1">every step gated.</em>
            </>
          }
          intro="How I design CI/CD: build, test and scan in CI, then GitOps with Argo CD deploys to Amazon EKS. Security checks are gates, not afterthoughts."
        />

        <div className="space-y-14">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="rounded-full border border-sky/30 bg-sky/[0.06] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-sky">Phase 1</span>
              <h3 className="font-serif text-3xl text-ink">Continuous Integration</h3>
            </div>
            <Track label="CI · on every push" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ci.map((s, i) => <StepCard key={s.n} s={s} i={i} />)}
            </div>
          </div>

          <Reveal>
            <div className="flex items-center gap-4 text-[13px] text-muted">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-sky/40" />
              <span className="rounded-full border border-linestrong px-4 py-1.5 font-mono text-[11px] text-accentlight">
                image tag committed → Argo CD takes over
              </span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-sky/40" />
            </div>
          </Reveal>

          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="rounded-full border border-sky/30 bg-sky/[0.06] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-sky">Phase 2</span>
              <h3 className="font-serif text-3xl text-ink">Continuous Delivery · GitOps</h3>
            </div>
            <Track label="CD · Argo CD reconciles" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {cd.map((s, i) => <StepCard key={s.n} s={s} i={i} />)}
            </div>
          </div>

          <Reveal>
            <GitOpsLoop />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
