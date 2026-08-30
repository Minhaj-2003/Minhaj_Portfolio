/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: {
          DEFAULT: '#06060c', // Deep space-black
          card: '#0f0f1d',   // Slightly lighter card background
          nav: 'rgba(6, 6, 12, 0.8)',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        lightBg: {
          DEFAULT: '#f8fafc', // Soft light gray slate
          card: '#ffffff',   // Solid white card
          nav: 'rgba(248, 250, 252, 0.8)',
          border: 'rgba(0, 0, 0, 0.06)',
        },
        brand: {
          primary: '#6366f1',   // Indigo
          secondary: '#a855f7', // Purple
          accent: '#06b6d4',    // Cyan
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'blob-slow': 'blobSlow 25s infinite alternate',
        'blob-reverse': 'blobReverse 20s infinite alternate',
        'pulse-slow': 'pulse 10s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        blobSlow: {
          '0%': { transform: 'translate(0px, 0px) scale(1) rotate(0deg)' },
          '33%': { transform: 'translate(40px, -60px) scale(1.15) rotate(120deg)' },
          '66%': { transform: 'translate(-30px, 30px) scale(0.9) rotate(240deg)' },
          '100%': { transform: 'translate(0px, 0px) scale(1) rotate(360deg)' },
        },
        blobReverse: {
          '0%': { transform: 'translate(0px, 0px) scale(1.1) rotate(360deg)' },
          '33%': { transform: 'translate(-30px, 40px) scale(0.9) rotate(240deg)' },
          '66%': { transform: 'translate(40px, -30px) scale(1.1) rotate(120deg)' },
          '100%': { transform: 'translate(0px, 0px) scale(1.1) rotate(0deg)' },
        }
      }
    },
  },
  plugins: [],
}
