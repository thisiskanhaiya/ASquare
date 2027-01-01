import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#080D19",
        graphite: "#111827",
        paper: "#F8FAFC",
        line: "#E5E7EB",
        electric: "#2563EB",
        teal: "#0D9488",
        violet: "#7C3AED",
        ink: "#0B1220",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: { tightest: "-0.035em" },
    },
  },
  plugins: [],
};
export default config;
