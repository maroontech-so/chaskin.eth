import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        hologram: {
          start: "#6366f1",
          end: "#a855f7"
        }
      },
      fontFamily: {
        sans: ["var(--font-geist)", "Inter", "sans-serif"]
      },
      backgroundImage: {
        "dot-grid":
          "radial-gradient(circle at center, rgba(0,0,0,0.15) 1px, transparent 0)"
      },
      boxShadow: {
        glow: "0 0 35px rgba(99,102,241,0.35)"
      }
    }
  },
  plugins: []
};

export default config;

