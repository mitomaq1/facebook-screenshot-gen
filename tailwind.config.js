/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        facebook: {
          blue: '#1877F2',
          lightblue: '#E7F3FF',
          gray: '#65676B',
          lightgray: '#F0F2F5',
          border: '#CED0D4',
        }
      }
    },
  },
  plugins: [],
}

