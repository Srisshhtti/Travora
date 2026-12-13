
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#edf3ee',
          100: '#dce8de',
          200: '#bfd4c3',
          300: '#94b69c',
          400: '#689477',
          500: '#477653',
          600: '#355f41',
          700: '#294b35',
          800: '#223c2c',
          900: '#1b3024',
        },
        cream: '#F4EFE4',
        sand: '#D8C7A5',
        sage: '#A7B5A0',
        ink: '#292D27',
        muted: '#77796F',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(36, 75, 56, 0.08)',
        card: '0 16px 45px rgba(36, 75, 56, 0.10)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
