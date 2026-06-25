import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        petrol: {
          green: "#00C853",
          blue: "#00B0FF",
          navy: "#07111F",
          ink: "#10141C",
          panel: "#111827"
        }
      },
      boxShadow: {
        glow: "0 0 42px rgba(0, 200, 83, 0.24)",
        blueglow: "0 0 38px rgba(0, 176, 255, 0.22)",
        premium: "0 24px 80px rgba(0, 0, 0, 0.42)"
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ]
      }
    }
  },
  plugins: []
};

export default config;
