/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        dark: {
          950: '#07070f',
          900: '#0d0d1a',
          800: '#13131f',
          700: '#1a1a2e',
          600: '#22223b',
          500: '#2d2d4a',
        },
        accent: {
          DEFAULT: '#6ee7b7',
          dark: '#34d399',
          glow: 'rgba(110,231,183,0.15)',
        },
        danger: '#f43f5e',
        success: '#10b981',
        warn: '#f59e0b',
      },
      boxShadow: {
        glow: '0 0 30px rgba(110,231,183,0.15)',
        card: '0 4px 32px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 48px rgba(0,0,0,0.5)',
        modal: '0 24px 80px rgba(0,0,0,0.6)',
      },
      backgroundImage: {
        'grid-dark': 'linear-gradient(rgba(110,231,183,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(110,231,183,0.03) 1px, transparent 1px)',
        'shimmer': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease',
        'slide-up': 'slideUp 0.35s cubic-bezier(0.16,1,0.3,1)',
        'shimmer': 'shimmer 2s infinite',
        'pulse-soft': 'pulseSoft 2s infinite',
        'toast-in': 'toastIn 0.4s cubic-bezier(0.16,1,0.3,1)',
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(20px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        pulseSoft: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.6 } },
        toastIn: { from: { opacity: 0, transform: 'translateY(100%) scale(0.9)' }, to: { opacity: 1, transform: 'translateY(0) scale(1)' } },
      },
    },
  },
  plugins: [],
}
