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
        gold: "#C9A96E",
        dark: "#0D0D0D",
        darkCard: "#111111",
        cream: "#F5F0E8",
        muted: "rgba(255,255,255,0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
