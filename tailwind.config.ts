import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        graphite: "#0B0B0D",
        carbon: "#111214",
        cyanGlow: "#27D7FF",
        electric: "#397CFF",
        frost: "#E8F7FF"
      },
      boxShadow: {
        glow: "0 0 34px rgba(39, 215, 255, 0.26)",
        "glow-soft": "0 0 80px rgba(57, 124, 255, 0.2)"
      },
      fontFamily: {
        sans: [
          "Inter",
          "SF Pro Display",
          "SF Pro Text",
          "Segoe UI",
          "system-ui",
          "sans-serif"
        ]
      },
      backgroundImage: {
        "premium-line":
          "linear-gradient(90deg, rgba(39, 215, 255, 0), rgba(39, 215, 255, 0.9), rgba(57, 124, 255, 0))"
      }
    }
  },
  plugins: []
};

export default config;
