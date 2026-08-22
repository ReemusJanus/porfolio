import { profile } from "@/app/data";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line bg-base py-24">
      <div className="section-reveal mx-auto max-w-6xl px-6">
        <div className="glass-panel rounded-2xl p-10 text-center sm:p-16">
          <div className="label-eyebrow text-signal">06 — connect</div>
          <h2 className="mx-auto mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Let&apos;s ship something reliable together.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-muted">
            Open to DevOps, SRE, and cloud infrastructure roles. Reach out directly — no ticketing
            system required.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`mailto:${profile.email}`}
              className="w-full rounded bg-signal px-6 py-3 font-mono text-sm font-medium text-base shadow-lg shadow-signal/10 transition-all hover:-translate-y-1 hover:shadow-signal/25 sm:w-auto"
            >
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="w-full rounded border border-white/15 bg-white/[0.035] px-6 py-3 font-mono text-sm text-ink backdrop-blur transition-all hover:-translate-y-1 hover:border-signal hover:bg-signal/10 hover:text-signal sm:w-auto"
            >
              {profile.phone}
            </a>
          </div>

          <div className="mt-6">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs text-faint underline decoration-line underline-offset-4 transition-colors hover:text-signal"
            >
              {profile.linkedin}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
