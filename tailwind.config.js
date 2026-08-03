/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        soil: { DEFAULT: "#1B140D", 2: "#251C12" },
        parchment: { DEFAULT: "#F6EFE0", 2: "#EFE5CE" },
        wheat: { DEFAULT: "#D6A419", bright: "#E8BB3B" },
        neem: { DEFAULT: "#3F6C4C", bright: "#4E8760" },
        monsoon: "#2E5F7A",
        rust: "#A6461F",
        ink: { DEFAULT: "#221B12", soft: "#4A4030" },
        ivory: { DEFAULT: "#FBF6EA", soft: "#D8CBAE" },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
    },
  },
  plugins: [],
}
