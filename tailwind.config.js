/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        clinical: '#E3F2FD',
        'slate-deep': '#263238',
        teal: '#B2DFDB',
        'teal-dark': '#80CBC4',
        ivory: '#FAFAFA',
        'text-primary': '#37474F',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Outfit"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

