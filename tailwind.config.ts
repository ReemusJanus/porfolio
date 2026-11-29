import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        onyx: "#0B1324",
        surface: "#111C31",
        raised: "#17233B",
        line: "rgba(200, 214, 236, 0.10)",
        linestrong: "rgba(200, 214, 236, 0.18)",
        ink: "#E8ECF3",
        muted: "#A3AEC2",
        faint: "#6E7B93",
        glow: "#6EA8FE",
        sky: "#8DB4F0",
        accent: "#B8C4D6",
        accentlight: "#E2E8F2",
        accentdeep: "#7D8AA3",
        live: "#7FD1A8",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        luxe: "0.28em",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.35", transform: "scale(0.8)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        flow: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(300%)" },
        },
        dash: {
          to: { strokeDashoffset: "-24" },
        },
      },
      animation: {
        marquee: "marquee 60s linear infinite",
        pulseDot: "pulseDot 2.4s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        dash: "dash 1.2s linear infinite",
        flow: "flow 3.2s cubic-bezier(0.45, 0, 0.55, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
