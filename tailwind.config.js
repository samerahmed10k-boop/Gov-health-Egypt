const defaultTheme = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // Set Cairo as the default sans font for the entire app
        sans: ['Cairo', ...defaultTheme.fontFamily.sans],
      }
    }
  },
  plugins: [],
};
