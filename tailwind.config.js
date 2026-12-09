/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#e64b32',
          orange: '#f5a623',
          ink: '#242321',
          cream: '#fffaf6',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        card: '0 12px 40px rgba(48, 37, 28, 0.07)',
      },
    },
  },
  plugins: [],
}
