import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Frontier ink on aged paper
        ink: {
          DEFAULT: "#3a2112",
          soft: "#6b4423",
          dark: "#1c0f06",
        },
        paper: {
          light: "#fdf6e3",
          DEFAULT: "#f3e2bd",
          deep: "#e2c690",
          edge: "#d3b27a",
          cream: "#f0dcb2",
        },
        table: "#1a0f08",
        outlaw: {
          DEFAULT: "#8a2a1c",
          bright: "#b0361f",
          deep: "#5a1a12",
        },
        cactus: "#3f6e2f",
        brass: {
          DEFAULT: "#a8741f",
          deep: "#7a520f",
          dark: "#8a5d0f",
        },
        team: {
          one: "#8a2a1c",
          two: "#2c5560",
        },
      },
      fontFamily: {
        rye: ["var(--font-rye)", "Georgia", "serif"],
        sc: ["var(--font-sc)", "Georgia", "serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        slab: ["var(--font-slab)", "Georgia", "serif"],
      },
      keyframes: {
        "pulse-ring": {
          "0%": { transform: "scale(0.95)", opacity: "0.55" },
          "70%": { transform: "scale(1.35)", opacity: "0" },
          "100%": { transform: "scale(1.35)", opacity: "0" },
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 1.6s cubic-bezier(0.2,0.6,0.4,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
