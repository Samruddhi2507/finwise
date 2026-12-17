/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#10231f', 900: '#18332d', 700: '#405750', 500: '#71817c' },
        emerald: { 50: '#edf8f3', 100: '#d9f0e5', 500: '#19a974', 600: '#12845b', 700: '#106a4b' },
        canvas: '#f6f8f7',
        line: '#e8eeeb',
      },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      boxShadow: { card: '0 2px 12px rgba(16, 35, 31, 0.045)', elevated: '0 18px 48px rgba(16, 35, 31, 0.14)' },
      borderRadius: { '2.5xl': '1.25rem' },
    },
  },
  plugins: [],
}
