/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0B0B0D',
          card: '#141418',
          surface: '#1A1A22',
          border: '#2A2A36',
          red: '#E31B23',
          'red-hover': '#FF2E38',
          'red-glow': 'rgba(227, 27, 35, 0.25)',
          white: '#FFFFFF',
          muted: '#94A3B8',
          light: '#E2E8F0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
