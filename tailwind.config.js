/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: { DEFAULT: '#121212', soft: '#1A1A19', card: '#1E1C16' },
        gold: { DEFAULT: '#D4AF37', light: '#E8C96A', dark: '#9C7A1E' },
        cream: { DEFAULT: '#F5F2EB', muted: '#B3AC9B' },
      },
      fontFamily: {
        heading: ['Cairo', 'sans-serif'],
        body: ['Tajawal', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s ease-out both',
      },
    },
  },
  plugins: [],
};