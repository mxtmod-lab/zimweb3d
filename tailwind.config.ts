// tailwind.config.ts
import type { Config } from "tailwindcss";

export default <Config>{
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sea: "hsl(200, 70%, 45%)",   // deep blue‑green ocean
        sand: "hsl(40, 80%, 65%)",   // warm sand gold
        teal: "hsl(170, 55%, 35%)",   // darker teal for accents
        "sea-dark": "hsl(200, 70%, 30%)",
        "sand-dark": "hsl(40, 55%, 45%)",
        "teal-dark": "hsl(170, 55%, 20%)",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["Roboto Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
