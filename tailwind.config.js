/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#202624',
          soft: '#4F5A55',
          muted: '#7E8883',
          faint: '#A8B0AB',
        },
        brand: {
          DEFAULT: '#147D70',
          dark: '#0E5F54',
          light: '#E8F5F0',
        },
        surface: '#F8F9F6',
        line: '#E3E8E4',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
