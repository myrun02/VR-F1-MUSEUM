import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        carbon: {
          950: "#07080B",
          900: "#0A0B0E",
          800: "#13161C",
          700: "#1B202A",
          600: "#262D3B",
        },
        f1red: "#E10600",
        eraGold: "#F59E0B",
        eraCyan: "#06B6D4",
        telemetryGreen: "#22C55E",
      },
      fontFamily: {
        display: ["var(--font-titillium)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
