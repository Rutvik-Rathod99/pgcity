const { heroui } = require("@heroui/react");

/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#060D17",
          900: "#0A192F",
          850: "#0F203C",
          800: "#13274A",
          700: "#1E3A6D",
        },
        ivory: {
          50: "#FCFAF6",
          100: "#F8F5EE",
          200: "#EFE9DD",
          300: "#DFD5C0",
        },
        teal: {
          500: "#0D9488",
          600: "#0B7A70",
          700: "#085C54",
        },
        saffron: {
          500: "#D97706",
          600: "#B45309",
          700: "#92400E",
        },
      },
      fontFamily: {
        sans: [
          "Plus Jakarta Sans",
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        serif: ["Playfair Display", "Newsreader", "Georgia", "serif"],
      },
      boxShadow: {
        "2xs": "0 1px 1px 0 rgba(0, 0, 0, 0.03)",
        xs: "0 1px 2px 0 rgba(0, 0, 0, 0.04)",
      },
    },
  },
  darkMode: "class",
  plugins: [heroui()],
};
