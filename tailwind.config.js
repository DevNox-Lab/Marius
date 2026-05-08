/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        marius: {
          red: 'rgb(140, 22, 18)',
          'red-deep': 'rgb(110, 16, 14)',
          'red-soft': 'rgb(170, 40, 34)',
          white: 'rgb(252, 255, 254)',
          cream: 'rgb(248, 241, 230)',
          'cream-warm': 'rgb(244, 232, 213)',
          charcoal: 'rgb(28, 24, 22)',
          gray: 'rgb(110, 105, 100)',
          'gray-soft': 'rgb(184, 178, 170)',
          gold: 'rgb(196, 154, 88)',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(28, 24, 22, 0.18)',
        glow: '0 20px 60px -20px rgba(140, 22, 18, 0.45)',
      },
      backgroundImage: {
        'marius-grain':
          "radial-gradient(rgba(252,255,254,0.06) 1px, transparent 1px)",
      },
      keyframes: {
        'pulse-slow': {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 1 },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'pulse-slow': 'pulse-slow 2.5s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
