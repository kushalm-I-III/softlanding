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
        softlanding: {
          primary: "#0f766e",
          secondary: "#134e4a",
          accent: "#14b8a6",
        },
      },
    },
  },
  plugins: [],
};

export default config;
