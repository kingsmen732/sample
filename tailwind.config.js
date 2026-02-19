/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'media',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        serif: ['"Noto Serif Display"', 'serif'],
      },
      colors: {
        background: '#222222',
        surface: '#281942', // Dark purple/blue from design
        primary: '#D6A562', // Gold/Bronze accent
      }
    },
  },
  plugins: [],
}
