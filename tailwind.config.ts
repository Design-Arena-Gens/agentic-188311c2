import type { Config } from "tailwindcss";

const config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: "#f5efe7",
        "sand-muted": "#f9f4ef",
        charcoal: "#1f1f1f",
        cacao: "#6f4e37",
        blush: "#f3d6c2",
        moss: "#4a5d4e",
        sky: "#b7d7d8",
      },
      fontFamily: {
        display: ["var(--font-playfair)"],
        sans: ["var(--font-manrope)"],
      },
      boxShadow: {
        card: "0 24px 60px -24px rgba(31, 31, 31, 0.35)",
      },
      backgroundImage: {
        "grain-overlay": "radial-gradient(circle at center, rgba(255,255,255,0.15), transparent 70%)",
        "hero-gradient": "linear-gradient(145deg, rgba(245,239,231,0.85), rgba(255,255,255,0.95))",
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
