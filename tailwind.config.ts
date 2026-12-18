import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        blush: "#FFF1F5",
        lavender: "#F3EEFF",
        skysoft: "#EEF7FF",
        cream: "#FFFDF7",
        ink: "#2E2A3B",
        accent: "#D96C98",
        accentDark: "#B84D79",
      },
      fontFamily: {
        sans: ["Padauk", "Noto Sans Myanmar", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
