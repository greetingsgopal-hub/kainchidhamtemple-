/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F0E5',
        'ivory-deep': '#EFE5D5',
        saffron: '#A34E24',
        'saffron-hover': '#8A3F1B',
        earth: '#39291F',
        'earth-muted': '#6B5A4E',
        gold: '#B18A4B',
        olive: '#68745A',
        'olive-soft': '#EDF0E9',
        surface: '#FFFFFF',
        hairline: '#E2D6C5',
      },
      fontFamily: {
        serif: [
          '"Cormorant Garamond"',
          'Georgia',
          'Cambria',
          '"Times New Roman"',
          'Times',
          'serif',
        ],
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      boxShadow: {
        soft: '0 10px 30px -15px rgba(57, 41, 31, 0.12)',
        drawer: '-12px 0 40px -10px rgba(57, 41, 31, 0.18)',
      },
      transitionTimingFunction: {
        heritage: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
