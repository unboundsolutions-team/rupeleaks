import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1A1A1F", // Dark Grey for text
        sand: "#F8FAFC", // Very Light Blue/Grey background
        line: "#E2E8F0", // Light border
        unboundBlue: "#008DFF", // Primary Ocean Blue
        unboundTeal: "#0D9488", // Professional Teal
        unboundOrange: "#EA580C", // Refined Orange
        unboundCyan: "#008DFF", // Mapping Cyan to Blue for consistency
        amber: "#008DFF",
        critical: "#EF4444",
        success: "#10B981",
      },
      boxShadow: {
        card: "0 4px 20px rgba(0, 0, 0, 0.05)",
        glow: "0 0 20px rgba(0, 141, 255, 0.1)",
      },
      fontFamily: {
        sans: ["'Poppins'", "Inter", "system-ui", "sans-serif"],
        mono: ["'Orbitron'", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;

