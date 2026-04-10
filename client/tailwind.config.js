/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Manrope', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        ink: '#0f0a1a',
        mist: '#f5f3ff',
        sand: '#faf8ff',
        primary: '#8b5cf6',
        secondary: '#6366f1',
        accent: '#ec4899',
        success: '#10b981',
        warning: '#f59e0b',
      },
      boxShadow: {
        soft: '0 20px 40px rgba(15, 23, 42, 0.12)',
        deep: '0 30px 60px rgba(15, 23, 42, 0.18)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(16px, -10px, 0)' },
        },
        shimmer: {
          '0%, 100%': { transform: 'translateX(-12%)' },
          '50%': { transform: 'translateX(12%)' },
        },
      },
      animation: {
        floaty: 'floaty 18s ease-in-out infinite',
        shimmer: 'shimmer 6s ease-in-out infinite',
        'rotate-3d': 'rotate-3d 6s linear infinite',
        'float-rotate': 'float-rotate 4s ease-in-out infinite',
        'neon-glow': 'neon-glow 2s ease-in-out infinite',
        'pulse-scale': 'pulse-scale 2s ease-in-out infinite',
      },
      scale: {
        102: '1.02',
      },
    },
  },
  plugins: [],
}
