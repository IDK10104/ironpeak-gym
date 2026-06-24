/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Barlow', 'system-ui', 'sans-serif'],
        display: ['Barlow Condensed', 'sans-serif'],
      },
      colors: {
        red: { DEFAULT: '#E8001D', dark: '#B8001A' },
        ink: '#0A0A0A',
        soft: '#F5F4F1',
        muted: '#6B6B6B',
        line: '#E2E1DE',
      },
    },
  },
  plugins: [],
}
