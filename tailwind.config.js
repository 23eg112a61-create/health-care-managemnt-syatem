/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#05050A',
          900: '#0A0A12',
          800: '#111127',
          700: '#1B1B35',
        },
        neon: {
          500: '#A855F7', // purple
          400: '#C084FC',
          300: '#D8B4FE',
        },
      },
      boxShadow: {
        neon:
          '0 0 0 1px rgba(168,85,247,.65), 0 0 18px rgba(168,85,247,.35), 0 0 48px rgba(168,85,247,.18)',
        'neon-soft':
          '0 0 0 1px rgba(192,132,252,.55), 0 0 14px rgba(192,132,252,.25)',
      },
      backgroundImage: {
        'grid-glow':
          'radial-gradient(600px circle at var(--mx,50%) var(--my,30%), rgba(168,85,247,.18), transparent 40%), radial-gradient(800px circle at 50% 10%, rgba(168,85,247,.10), transparent 55%), linear-gradient(to bottom, rgba(0,0,0,.0), rgba(0,0,0,.35))',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        shimmer: 'shimmer 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

