import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        parchment: "var(--parchment)",
        cream: "var(--cream)",
        peach: "var(--peach)",
        butter: "var(--butter)",
        flax: "var(--flax)",
        terracotta: "var(--terracotta)",
        bark: "var(--bark)",
        stone: "var(--stone)",
        chocolate: "var(--chocolate)",
        primary: "var(--terracotta)",
        accent: "var(--flax)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Cormorant Garamond", "Georgia", "serif"],
        body: ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "ui-monospace", "monospace"],
        script: ["var(--font-script)", "cursive"],
      },
      letterSpacing: {
        "ultra": "0.3em",
      },
      animation: {
        "drift-slow": "drift 14s ease-in-out infinite",
        "shine": "shine 3s linear infinite",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shine: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
