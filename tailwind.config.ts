import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        logo: ["var(--font-logo)", "Georgia", "serif"],
        heading: ["var(--font-heading)", "Playfair Display", "Georgia", "serif"],
        body: ["var(--font-body)", "Roboto", "system-ui", "sans-serif"],
      },
      fontSize: {
        "hero-xl": ["4.25rem", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "hero-lg": ["3.875rem", { lineHeight: "1.06", letterSpacing: "-0.02em" }],
        "section-xl": ["3.875rem", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "section-lg": ["3.25rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
    },
  },
  plugins: [],
} satisfies Config;
