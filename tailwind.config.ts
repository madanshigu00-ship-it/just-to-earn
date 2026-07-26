import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        surface: "#0d0d14",
        primary: {
          DEFAULT: "#7c5cff",
          light: "#a78bfa",
          dark: "#4f46e5",
        },
        accent: {
          DEFAULT: "#22c55e",
          light: "#4ade80",
        },
        panel: "rgba(15, 23, 42, 0.72)",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "gradient-hero":
          "radial-gradient(circle at top left, rgba(99,102,241,0.16), transparent 30%), radial-gradient(circle at top right, rgba(59,130,246,0.12), transparent 22%), radial-gradient(circle at bottom left, rgba(16,185,129,0.10), transparent 24%)",
      },
      boxShadow: {
        glow: "0 0 42px rgba(124,92,255,0.18)",
        panel: "0 20px 80px rgba(0,0,0,0.35)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulse: {
          "0%, 100%": { opacity: "0.75" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulse: "pulse 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
