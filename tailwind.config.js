/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [
    require('tailwindcss-rtl'),
    require('postcss-preset-env')({
      features: {
        'nesting-rules': true,
      },
    }),
  ],
};
