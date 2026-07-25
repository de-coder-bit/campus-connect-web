/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#2952E3",
          dark: "#2245C9",
          light: "#EAF0FF",
        },
        ink: "#0B1B3A",
        muted: "#7C87A6",
        faint: "#A6AFC7",
        surface: "#F7F9FC",
        border: "#E4E9F5",
        mint: "#22C7A9",
      },
    },
  },
  plugins: [],
}
