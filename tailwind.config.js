/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'valentine-pink': '#FF69B4',
        'valentine-red': '#FF1744',
        'valentine-light': '#FFB3D9',
      },
    },
  },
  plugins: [],
}
