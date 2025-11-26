/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'pr-red': '#E00000',
        'pr-black': '#000000',
        'pr-dark': '#111111',
        'pr-darker': '#1A1A1A',
      },
      fontFamily: {
        'impact': ['Impact', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'telugu': ['Noto Sans Telugu', 'sans-serif'],
        'hindi': ['Noto Sans Devanagari', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
