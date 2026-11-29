/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "3rem",
      },
    },
    extend: {
      colors: {
        brand: {
          navy: "#071A2F",
          blue: "#1E3A8A",
          teal: "#0D9488",
          emerald: "#059669",
          ivory: "#FAFBFD",
          light: "#F4F7FA",
          dark: "#051120",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["Plus Jakarta Sans", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Instrument Serif", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(7, 26, 47, 0.04), 0 10px 28px -12px rgba(7, 26, 47, 0.09)",
        "card-hover": "0 4px 12px rgba(7, 26, 47, 0.06), 0 20px 40px -12px rgba(7, 26, 47, 0.14)",
        elevated: "0 20px 50px -15px rgba(7, 26, 47, 0.22)",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
    require("@tailwindcss/aspect-ratio"),
  ],
};
