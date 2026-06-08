import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: "#2f5d50",
        moss: "#7d9f74",
        clay: "#b26f4b",
        ochre: "#d0a64f",
        ink: "#26312d",
        paper: "#fbfaf6",
        river: "#5b7f8c"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 18px 55px rgba(38, 49, 45, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
