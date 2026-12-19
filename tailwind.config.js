/** @type {import('tailwindcss').Config} */
// Container widths (B118): one rule for the whole site.
// 7xl (1280px): full page sections and wide grids (Home, Work, Services).
// 6xl (1152px): wide content (About hero, Contact).
// 5xl (1024px): medium sections (Pricing teaser).
// 4xl (896px): narrow text sections (Home problem, About story).
// 3xl (768px): document pages (Privacy, Terms, FAQ).
// 2xl (672px): forms and previews (Enquiry form, Contact form, ELS preview).
// xl (576px) and below: small text blocks, inputs, chat bubbles.
// The two viewport-based caps in WhatsAppFloat (popup width, message width)
// are not layout containers and stay as they are.
export default {
  darkMode: false, // light only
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
      boxShadow: {
        // Two shadow tokens (B117). The five neutral shadows site-wide use
        // these; the three coloured accent glows (aqua toggle pill, aqua
        // popular card, green WhatsApp button) stay as intentional brand
        // values, they are glows, not neutral shadows.
        card: '0 1px 2px rgba(10,25,47,0.04), 0 12px 32px rgba(10,25,47,0.06)',
        lift: '0 2px 4px rgba(10,25,47,0.05), 0 24px 48px rgba(0,119,182,0.12)',
      },
      fontFamily: {
        bengali: ['"Hind Siliguri"', 'sans-serif'],
        display: ['"Hind Siliguri"', 'sans-serif'],
        hero: ['"Hind Siliguri"', 'sans-serif'],
        inter: ['Inter', '"Hind Siliguri"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      // DESIGN.md radius: cards 30px, stages 37px, pills stay full.
      borderRadius: {
        xl: '20px',
        '2xl': '30px',
        '3xl': '37px',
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
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        marqueeSlow: 'marquee 45s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.4s ease-in-out infinite',
        fadeInUp: 'fadeInUp 0.7s ease-out both',
        wave: 'wave 9s linear infinite',
      },
    },
  },
  plugins: [],
};
