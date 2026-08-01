/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0A1128', // Background
          800: '#111D4A', // Lighter background/cards
          700: '#1C2E63',
        },
        cyan: {
          400: '#22d3ee',
          500: '#06b6d4', // Primary Accent
        },
        lime: {
          400: '#a3e635',
          500: '#84cc16', // Secondary Accent
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
