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
        espresso: {
          DEFAULT: "#1E120B",
          deep: "#150C07",
          dark: "#24160E",
          secondary: "#24160E",
          card: "#2A1A12",
          surface: "#2A1A12",
          border: "#4A3022",
          darker: "#150C07",
        },
        chocolate: "#2A1A12",
        forest: {
          DEFAULT: "#294736",
          dark: "#1B3024",
          deep: "#15251C",
          light: "#3E6B51",
        },
        cream: {
          DEFAULT: "#F2E8D7",
          light: "#FAF4E8",
          muted: "#E6D9C3",
          secondary: "#C7B2A1",
        },
        copper: {
          DEFAULT: "#A96C40",
          light: "#C28B5E",
          hover: "#BA7D50",
          dark: "#8A542F",
          border: "#B68E6D",
        },
        sand: "#C7B2A1",
        "warm-border": "#4A3022",
        roasted: {
          red: "#9E463B",
        },
      },
      fontFamily: {
        logo: [
          "var(--font-cinzel)",
          "var(--font-cormorant)",
          "'Cinzel'",
          "'Cormorant Garamond'",
          "Georgia",
          "serif",
        ],
        display: ["var(--font-cormorant)", "'Cormorant Garamond'", "Georgia", "serif"],
        serif: ["var(--font-playfair)", "'Playfair Display'", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "'DM Sans'", "system-ui", "sans-serif"],
        script: ["var(--font-alex-brush)", "'Alex Brush'", "cursive"],
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      maxWidth: {
        editorial: "1360px",
        "editorial-wide": "1400px",
      },
      boxShadow: {
        subtle: "0 10px 28px -12px rgba(0, 0, 0, 0.45)",
        warm: "0 16px 40px -16px rgba(0, 0, 0, 0.55)",
        copper: "0 6px 24px -6px rgba(169, 108, 64, 0.32)",
        luxury: "0 24px 56px -18px rgba(0, 0, 0, 0.65)",
      },
    },
  },
  plugins: [],
};

export default config;
