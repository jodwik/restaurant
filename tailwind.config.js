/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fefaf5',
          100: '#fef2e7',
          200: '#fde1c2',
          300: '#fcc997',
          400: '#FFB22C', // Main orange
          500: '#f59e0b',
          600: '#d97706',
          700: '#854836', // Brown accent
          800: '#92400e',
          900: '#78350f',
        },
        neutral: {
          50: '#F7F7F7',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#000000',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};