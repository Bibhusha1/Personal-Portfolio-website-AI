import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"]
      },
      colors: {
        brand: {
          blue: "#2563EB",
          violet: "#7C3AED",
          cyan: "#06B6D4",
          dark: "#0F172A",
          light: "#F8FAFC"
        }
      },
      boxShadow: {
        premium: "0 24px 70px rgba(15, 23, 42, 0.14)",
        glow: "0 18px 60px rgba(37, 99, 235, 0.24)"
      }
    }
  },
  plugins: []
};

export default config;
