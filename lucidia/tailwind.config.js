/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#070b14',
          900: '#0b1220',
          800: '#101a2c',
          700: '#182339',
          600: '#22304a',
        },
        fog: {
          400: '#7c93ad',
          300: '#a3b6cc',
          200: '#cbd8e6',
        },
        beacon: {
          500: '#e8a23d',
          400: '#f0b658',
          300: '#f6ca80',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
      },
      boxShadow: {
        glow: '0 0 60px -12px rgba(232, 162, 61, 0.45)',
      },
      keyframes: {
        sweep: {
          '0%': { transform: 'rotate(-38deg)' },
          '50%': { transform: 'rotate(38deg)' },
          '100%': { transform: 'rotate(-38deg)' },
        },
        drift: {
          '0%': { transform: 'translateX(-6%) translateY(0)' },
          '50%': { transform: 'translateX(4%) translateY(-3%)' },
          '100%': { transform: 'translateX(-6%) translateY(0)' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        sweep: 'sweep 6s ease-in-out infinite',
        drift: 'drift 18s ease-in-out infinite',
        rise: 'rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
};
