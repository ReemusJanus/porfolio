import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        onyx: "#0A0A0B",
        surface: "#111113",
        raised: "#17171A",
        line: "rgba(237, 232, 223, 0.09)",
        linestrong: "rgba(237, 232, 223, 0.16)",
        ink: "#EDE8DF",
        muted: "#A8A296",
        faint: "#6F6A61",
        gold: "#C9A96E",
        goldlight: "#E6CFA0",
        golddeep: "#8C7345",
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
        dash: {
          to: { strokeDashoffset: "-24" },
        },
      },
      animation: {
        marquee: "marquee 60s linear infinite",
        pulseDot: "pulseDot 2.4s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        dash: "dash 1.2s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
