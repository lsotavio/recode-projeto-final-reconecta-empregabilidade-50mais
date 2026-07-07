/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy:    { DEFAULT: '#1B3A6B', dark: '#142D56' },
        amber:   { DEFAULT: '#D97706', bg:   '#FFFBEB' },
        surface: '#F9F8F5',
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
      },
      borderRadius: { card: '12px', btn: '10px' },
    },
  },
  plugins: [],
}
