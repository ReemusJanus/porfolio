"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile, stats, pipeline } from "@/app/data";

const bootLines = [
  { cmd: "whoami", out: "reemus.janus" },
  { cmd: "cat role.txt", out: "devops engineer · 4+ yrs · aws / k8s / ci-cd" },
  { cmd: "uptime --check prod", out: "99.9% — all systems nominal" },
];

function TypedLine({ cmd, out, startDelay }: { cmd: string; out: string; startDelay: number }) {
  const [typed, setTyped] = useState("");
  const [showOut, setShowOut] = useState(false);

  useEffect(() => {
    let i = 0;
    const startTimer = setTimeout(() => {
      const iv = setInterval(() => {
        i += 1;
        setTyped(cmd.slice(0, i));
        if (i >= cmd.length) {
          clearInterval(iv);
          setTimeout(() => setShowOut(true), 180);
        }
      }, 32);
    }, startDelay);
    return () => clearTimeout(startTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="font-mono text-[13px] leading-relaxed sm:text-sm">
      <span className="text-signal">$</span>{" "}
      <span className="text-ink">{typed}</span>
      {!showOut && <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-blink bg-signal align-middle" />}
      {showOut && <div className="pl-4 text-faint">{out}</div>}
    </div>
  );
}

export default function Hero() {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => {
      setActiveStage((s) => (s + 1) % (pipeline.length + 1));
    }, 1500);
    return () => clearInterval(iv);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden bg-grid bg-grid-cell pt-20 sm:pt-28">
      <div className="ambient-orb -left-28 top-24 h-72 w-72 bg-signal" aria-hidden />
      <div className="ambient-orb -right-32 top-10 h-96 w-96 bg-blue-500 [animation-delay:-4s]" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(94,234,212,0.09), transparent)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-6 pb-16">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <div className="label-eyebrow mb-5 flex items-center gap-2 text-signal">
              <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulseDot" />
              status: operational
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl"
            >
              {profile.name}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-3 font-display text-lg text-muted sm:text-xl"
            >
              {profile.title} — infrastructure, pipelines, observability.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted"
            >
              {profile.summary}
            </motion.p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded bg-signal px-5 py-2.5 font-mono text-sm font-medium text-base shadow-lg shadow-signal/10 transition-all hover:-translate-y-1 hover:shadow-signal/25"
              >
                deploy a conversation →
              </a>
              <a
                href="#experience"
                className="rounded border border-white/15 bg-white/[0.035] px-5 py-2.5 font-mono text-sm text-ink backdrop-blur transition-all hover:-translate-y-1 hover:border-signal hover:bg-signal/10 hover:text-signal"
              >
                view experience log
              </a>
            </div>

            <div className="glass-panel mt-10 grid grid-cols-2 gap-px overflow-hidden rounded sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-base/35 px-4 py-4 transition-colors hover:bg-signal/[0.07]">
                  <div className="font-display text-2xl font-semibold text-signal">{s.value}</div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-faint">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Signature panel: boot sequence + live pipeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass-panel rounded-xl shadow-2xl shadow-black/40"
          >
            <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-crit/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-warn/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-signal/70" />
              <span className="ml-3 font-mono text-[11px] text-faint">session — prod-console</span>
            </div>
            <div className="space-y-3 px-5 py-5">
              {bootLines.map((l, i) => (
                <TypedLine key={l.cmd} cmd={l.cmd} out={l.out} startDelay={i * 900} />
              ))}
            </div>

            <div className="border-t border-line px-5 py-5">
              <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-faint">
                deploy.pipeline — looping
              </div>
              <div className="flex items-center">
                {pipeline.map((p, i) => {
                  const isActive = activeStage === i;
                  const isDone = i < activeStage;
                  return (
                    <div key={p.stage} className="flex flex-1 items-center last:flex-none">
                      <div className="flex flex-col items-center gap-1.5">
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full border text-[10px] font-mono transition-colors duration-300 ${
                            isDone
                              ? "border-signal bg-signal/15 text-signal"
                              : isActive
                              ? "border-warn bg-warn/15 text-warn"
                              : "border-line text-faint"
                          }`}
                        >
                          {isDone ? "✓" : i + 1}
                        </div>
                        <div className="text-center font-mono text-[9px] uppercase tracking-wider text-faint">
                          {p.stage}
                        </div>
                      </div>
                      {i < pipeline.length - 1 && (
                        <div
                          className={`mx-1 h-px flex-1 transition-colors duration-300 ${
                            i < activeStage ? "bg-signal" : "bg-line"
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 font-mono text-[11px] text-faint">
                {pipeline[Math.min(activeStage, pipeline.length - 1)]?.detail}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
