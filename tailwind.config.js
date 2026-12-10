/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F9F6F0',
        sand: '#EDE8DF',
        'sand-dark': '#E5DFD5',
        charcoal: '#111111',
        graphite: '#3A3A3A',
        ink: '#2B2B2B',
        terracotta: {
          DEFAULT: '#D35433',
          hover: '#B94325',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        bento: '20px',
      },
    },
  },
  plugins: [],
};
