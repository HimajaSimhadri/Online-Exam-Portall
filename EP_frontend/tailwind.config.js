/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",     // Blue-600
        success: "#16a34a",     // Green-600
        danger: "#dc2626",      // Red-600
        warning: "#eab308",     // Yellow-500
        bgLight: "#f3f4f6",     // Gray-100
        bgDark: "#030712",      // Gray-950
        cardLight: "#ffffff",
        cardDark: "#111827",
      },

      boxShadow: {
        soft: "0 2px 8px rgba(0,0,0,0.08)",
        md: "0 4px 12px rgba(0,0,0,0.12)",
      },

      borderRadius: {
        xl: "14px",
      },

      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

