import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink:       "#05040f",
        panel:     "#0d0b1e",
        accent:    "#a78bfa",   // violet-400  – primary purple
        fuchsia:   "#f472b6",   // pink-400    – secondary fuchsia
        violetGlow:"#7c3aed"    // violet-600  – deep glow
      },
      fontFamily: {
        sans:    ["var(--font-inter)",  "Inter",  "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "Outfit", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow:    "0 0 40px rgba(167,139,250,0.30)",
        fuchsia: "0 0 40px rgba(244,114,182,0.25)"
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at top left,  rgba(167,139,250,.20), transparent 32%), " +
          "radial-gradient(circle at top right, rgba(244,114,182,.16), transparent 28%)"
      },
      animation: {
        float:   "float 5s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        shimmer: "shimmer 3s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
