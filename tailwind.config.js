/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#faf7f2',
        charcoal: '#2d2d2d',
        pastel: {
          purple: '#9b8ec4',
          pink: '#e8a5a5',
          yellow: '#f5e6a3',
          green: '#a8c5a0',
          blue: '#a8c5e8',
        }
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}