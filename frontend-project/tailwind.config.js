/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkblue: {
          50: '#eef0f7',
          100: '#d0d4e8',
          200: '#b3b8d1',
          300: '#8089b3',
          400: '#4d5994',
          500: '#1a2a75',
          600: '#0f1d5e',
          700: '#0c184d',
          800: '#09133c',
          900: '#03091a',
        },
      },
      screens: {
        xs: '360px',
        watch: '200px',
      },
    },
  },
  plugins: [],
}
