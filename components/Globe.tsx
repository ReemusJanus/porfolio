"use client";

import { useEffect, useRef } from "react";

// Decorative 3D globe drawn on a 2D canvas (no WebGL / no extra library).
// Shows relocation arcs from India to the target regions.

type City = { name: string; lat: number; lon: number; home?: boolean };

const CITIES: City[] = [
  { name: "India", lat: 20.6, lon: 78.9, home: true },
  { name: "EU", lat: 50.1, lon: 8.7 },
  { name: "GCC", lat: 25.2, lon: 55.3 },
  { name: "Singapore", lat: 1.35, lon: 103.8 },
  { name: "Malaysia", lat: 3.14, lon: 101.7 },
];

const DEG = Math.PI / 180;
const CENTER_LAT = 22 * DEG; // tilt so the band India–Europe–SE Asia faces the viewer
const CENTER_LON = 62 * DEG;
const SWAY = 0.55; // radians of gentle left/right rotation

type V3 = [number, number, number];

function toVec(lat: number, lon: number): V3 {
  return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
}

function slerp(a: V3, b: V3, t: number): V3 {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const om = Math.acos(dot);
  if (om < 1e-6) return a;
  const s = Math.sin(om);
  const k1 = Math.sin((1 - t) * om) / s;
  const k2 = Math.sin(t * om) / s;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
}

export default function Globe({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const monoFont =
      getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim() || "ui-monospace, monospace";

    // Evenly spread dots on the sphere (Fibonacci lattice), stored as lat/lon.
    const N = 1100;
    const dots: { lat: number; lon: number }[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const theta = golden * i;
      dots.push({ lat: Math.asin(y), lon: theta % (2 * Math.PI) });
    }

    const home = CITIES.find((c) => c.home)!;
    const targets = CITIES.filter((c) => !c.home);
    const arcs = targets.map((c) => {
      const a = toVec(home.lat * DEG, home.lon * DEG);
      const b = toVec(c.lat * DEG, c.lon * DEG);
      const pts: V3[] = [];
      const steps = 60;
      const dist = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
      const lift = 0.12 + dist * 0.28; // longer routes arc higher
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const p = slerp(a, b, t);
        const h = 1 + Math.sin(Math.PI * t) * lift;
        pts.push([p[0] * h, p[1] * h, p[2] * h]);
      }
      return pts;
    });

    let w = 0, h = 0, r = 0, cx = 0, cy = 0;
    let redrawStatic: (() => void) | null = null;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      r = Math.min(w, h) * 0.4;
      cx = w / 2;
      cy = h / 2;
      redrawStatic?.();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Mouse parallax (desktop only)
    let mx = 0, my = 0, tmx = 0, tmy = 0;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onPointer = (e: PointerEvent) => {
      tmx = (e.clientX / window.innerWidth - 0.5) * 2;
      tmy = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (fine && !reduce) window.addEventListener("pointermove", onPointer, { passive: true });

    // Rotation: lon offset and fixed latitude tilt, applied to unit vectors.
    let lon0 = CENTER_LON;
    let lat0 = CENTER_LAT;
    const project = (v: V3): [number, number, number] => {
      // rotate around Y by -lon0
      const cl = Math.cos(-lon0), sl = Math.sin(-lon0);
      const x1 = v[0] * cl + v[2] * sl;
      const z1 = -v[0] * sl + v[2] * cl;
      // rotate around X so lat0 sits at the centre
      const ct = Math.cos(lat0), st = Math.sin(lat0);
      const y2 = v[1] * ct - z1 * st;
      const z2 = v[1] * st + z1 * ct;
      return [cx + x1 * r, cy - y2 * r, z2];
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const t = time / 1000;

      mx += (tmx - mx) * 0.04;
      my += (tmy - my) * 0.04;
      lon0 = CENTER_LON + (reduce ? 0 : Math.sin(t * 0.12) * SWAY) - mx * 0.25;
      lat0 = CENTER_LAT + my * 0.12;

      // Atmosphere glow
      const glow = ctx.createRadialGradient(cx, cy, r * 0.85, cx, cy, r * 1.35);
      glow.addColorStop(0, "rgba(110,168,254,0.16)");
      glow.addColorStop(1, "rgba(110,168,254,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Sphere body with a soft light from the top-left
      const body = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r);
      body.addColorStop(0, "rgba(40,62,104,0.55)");
      body.addColorStop(1, "rgba(11,19,36,0.15)");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(141,180,240,0.22)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Dots: front side bright, back side faint for depth
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const [x, y, z] = project(toVec(d.lat, d.lon));
        if (z < -0.15) continue;
        const a = z > 0 ? 0.25 + z * 0.55 : 0.06;
        ctx.fillStyle = `rgba(200,214,236,${a.toFixed(3)})`;
        const s = z > 0 ? 0.6 + z * 0.9 : 0.5;
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }

      // Arcs with a travelling light pulse
      arcs.forEach((pts, ai) => {
        const proj = pts.map(project);
        for (let i = 1; i < proj.length; i++) {
          const p0 = proj[i - 1], p1 = proj[i];
          if (p0[2] < -0.05 && p1[2] < -0.05) continue;
          const alpha = Math.max(0.08, Math.min(1, (p1[2] + 0.2) * 0.9)) * 0.55;
          ctx.strokeStyle = `rgba(141,180,240,${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(p0[0], p0[1]);
          ctx.lineTo(p1[0], p1[1]);
          ctx.stroke();
        }
        const phase = reduce ? 0.6 : ((t * 0.22 + ai * 0.23) % 1);
        const idx = Math.floor(phase * (proj.length - 1));
        const head = proj[idx];
        if (head[2] > -0.05) {
          const g = ctx.createRadialGradient(head[0], head[1], 0, head[0], head[1], 9);
          g.addColorStop(0, "rgba(226,232,242,0.95)");
          g.addColorStop(0.4, "rgba(110,168,254,0.45)");
          g.addColorStop(1, "rgba(110,168,254,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(head[0], head[1], 9, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // City markers and labels
      ctx.font = `500 11px ${monoFont}`;
      ctx.textBaseline = "middle";
      CITIES.forEach((c) => {
        const [x, y, z] = project(toVec(c.lat * DEG, c.lon * DEG));
        if (z < 0.05) return;
        const pulse = reduce ? 0.5 : (Math.sin(t * 2.2 + c.lon) + 1) / 2;
        ctx.strokeStyle = c.home ? `rgba(127,209,168,${0.25 + pulse * 0.4})` : `rgba(141,180,240,${0.2 + pulse * 0.4})`;
        ctx.beginPath();
        ctx.arc(x, y, 5 + pulse * 5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = c.home ? "#7FD1A8" : "#E2E8F2";
        ctx.beginPath();
        ctx.arc(x, y, 2.6, 0, Math.PI * 2);
        ctx.fill();
        // keep SG / MY labels from colliding
        const dy = c.name === "Malaysia" ? -14 : c.name === "Singapore" ? 12 : 0;
        ctx.fillStyle = `rgba(226,232,242,${Math.min(1, z * 1.4).toFixed(3)})`;
        ctx.fillText(c.name.toUpperCase(), x + 10, y + dy);
      });
    };

    let raf = 0;
    let visible = true;
    const loop = (time: number) => {
      draw(time);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    let io: IntersectionObserver | undefined;
    const onVisibility = () => (document.hidden ? stop() : start());
    if (reduce) {
      redrawStatic = () => draw(0);
      draw(0);
    } else {
      io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible) start();
        else stop();
      });
      io.observe(canvas);
      document.addEventListener("visibilitychange", onVisibility);
      start();
    }

    return () => {
      stop();
      io?.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
