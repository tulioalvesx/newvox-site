import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        newvox: {
          50: "#fff7e6",
          100: "#ffe8bf",
          200: "#ffd58f",
          300: "#ffbe5f",
          400: "#ffa433",
          500: "#ff8a00",
          600: "#e67c00",
          700: "#bf6700",
          800: "#8f4e00",
          900: "#663700",
        }
      }
    },
  },
  plugins: [],
};
export default config;
