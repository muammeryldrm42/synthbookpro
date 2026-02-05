import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0B0F14",
          900: "#0F1520",
          850: "#121A26"
        },
        brand: {
          turq: "#18D6C8",
          turq2: "#0FB3A8",
          red: "#FF3B3B",
          red2: "#D92B2B"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.35)",
        lift: "0 16px 42px rgba(0,0,0,0.55)"
      },
      borderRadius: {
        xl: "14px",
        '2xl': "18px"
      }
    }
  },
  plugins: []
};
export default config;
