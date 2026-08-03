import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#b8860b",
          light: "#d4a017",
          lighter: "#e8c040",
        },
        ink: {
          DEFAULT: "#0c0c10",
          panel: "#131318",
          border: "#232329",
          muted: "#8b8b96",
        },
        red: {
          DEFAULT: "#c41e3a",
          dark: "#a01830",
        },
      },
      fontFamily: {
        serif: ["var(--font-source-serif)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
