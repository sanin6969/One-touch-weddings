/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A065',
          light: '#D9BD8C',
          dark: '#BF9B5B',
        },
        ink: {
          DEFAULT: '#1a1a1a',
          deep: '#111111',
        },
        cream: '#fafaf8',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Jost', 'sans-serif'],
        display: ['Cinzel', 'serif'],
      },
    },
  },
  plugins: [],
}
