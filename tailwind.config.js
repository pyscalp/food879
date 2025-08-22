/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#8B4513', // SaddleBrown - for a rich, sate-like color
        'brand-secondary': '#D2691E', // Chocolate - a warmer brown accent
        'brand-accent': '#FFC107', // Amber - for highlights and CTAs
        'brand-dark': '#2F1B12', // A very dark brown, almost black
        'brand-light': '#F5F5DC', // Beige - for backgrounds
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },
    },
  },
  plugins: [],
}