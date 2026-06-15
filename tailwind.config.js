/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'dark': '#0a0a0a',
        'dark-secondary': '#1a1a1a',
        'dark-tertiary': '#2d2d2d',
        'primary': '#ff6b35',
        'primary-dark': '#ff5520',
        'accent': '#00d9ff',
        'accent-light': '#00ffff',
      },
      backdropBlur: {
        'xs': '2px',
      },
      fontFamily: {
        'sans': ['system-ui', 'sans-serif'],
        'display': ['system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
