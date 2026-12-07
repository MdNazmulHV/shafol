/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        aqua: {
          50: '#E0F8FC',
          100: '#B3EDF5',
          200: '#7FE0EE',
          300: '#48CAE4',
          400: '#00B4D8',
          500: '#0096C7',
          600: '#0077B6',
          700: '#025E8F',
          800: '#024665',
          900: '#023047',
        },
        navy: {
          700: '#12294A',
          800: '#0E2039',
          900: '#0A192F',
          950: '#060F1E',
        },
      },
      fontFamily: {
        bengali: ['"Hind Siliguri"', '"Noto Sans Bengali"', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 180, 216, 0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 180, 216, 0.7)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        wave: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        lampSwing: {
          '0%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(5deg)' },
          '55%': { transform: 'rotate(-3.5deg)' },
          '80%': { transform: 'rotate(1.5deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        pullString: {
          '0%': { transform: 'translateY(0)' },
          '40%': { transform: 'translateY(5px)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        marqueeSlow: 'marquee 45s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.4s ease-in-out infinite',
        fadeInUp: 'fadeInUp 0.7s ease-out both',
        wave: 'wave 9s linear infinite',
        lampSwing: 'lampSwing 0.7s ease-in-out',
        pullString: 'pullString 0.35s ease',
      },
    },
  },
  plugins: [],
};
