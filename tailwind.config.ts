import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#F5F1E5", // Fond principal beige clair
          light: "#FAF8F2", // Variante plus claire
          dark: "#E8E2D0", // Variante plus foncée
        },
        secondary: {
          DEFAULT: "#433E3D", // Texte principal brun foncé
          light: "#6B6564", // Variante plus claire pour textes secondaires
          lighter: "#8F8886", // Variante encore plus claire
        },
      },
      fontFamily: {
        inter: ["var(--font-inter)"],
        playfair: ["var(--font-playfair)"],
      },
    },
  },
  plugins: [],
};

export default config;
