import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'Inter'", "system-ui", "sans-serif"]
      },
      colors: {
        dusk: {
          50: "#f8f6f9",
          100: "#f1ecf3",
          200: "#dcd0e2",
          300: "#c3accc",
          400: "#a084b1",
          500: "#87679b",
          600: "#6b4c80",
          700: "#543a66",
          800: "#3a2748",
          900: "#22152a"
        }
      }
    }
  },
  plugins: []
};

export default config;
