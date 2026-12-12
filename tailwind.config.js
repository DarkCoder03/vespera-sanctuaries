/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        alabaster: "#F6F5F1",
        surface: "#FAF9F6",
        charcoal: "#1A1A1A",
        muted: "#6B6A66",
        stoneLine: "#E2DFD8",
        forestSlate: "#2F3A35",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};