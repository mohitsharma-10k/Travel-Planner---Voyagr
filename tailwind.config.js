/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#101416',
        mist: '#edf4f1',
        reef: '#0e7c72',
        coral: '#e76f51',
        saffron: '#f2b84b',
        glacier: '#b9d7ea',
      },
      boxShadow: {
        soft: '0 24px 80px rgba(13, 26, 30, 0.18)',
      },
    },
  },
  plugins: [],
};
