/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: '#FAF8F5',
        surface: '#FFFFFF',
        charcoal: '#1C1917',
        muted: '#57534E',
        saffron: '#EA580C',
        'saffron-soft': '#FFF7ED',
        deodar: '#15803D',
        'border-warm': '#E7E5E4',
      },
      fontFamily: {
        serif: ['Lora', 'Georgia', 'Cambria', '"Times New Roman"', 'Times', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 1px 2px 0 rgba(28, 25, 23, 0.04)',
        card: '0 2px 10px -2px rgba(28, 25, 23, 0.06), 0 1px 3px -1px rgba(28, 25, 23, 0.04)',
      },
    },
  },
  plugins: [],
};
