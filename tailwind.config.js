/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          500: '#10B981',
          600: '#059669',
          700: '#047857',
        },
        cyan: {
          400: '#22D3EE',
          500: '#06B6D4',
          600: '#0891B2',
        },
        orange: {
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
        },
        pink: {
          500: '#EC4899',
          600: '#DB2777',
          700: '#BE185D',
        },
        yellow: {
          400: '#FACC15',
          500: '#EAB308',
          600: '#CA8A04',
        },
      },
      boxShadow: {
        glow: '0 10px 30px -10px rgba(34, 211, 238, 0.45)',
        soft: '0 8px 24px rgba(0,0,0,0.12)'
      },
      backdropBlur: {
        xs: '2px'
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out both',
        'slide-up': 'slide-up 0.3s ease-out both'
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 }
        },
        'slide-up': {
          '0%': { transform: 'translateY(8px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 }
        }
      }
    },
  },
  plugins: [],
}
