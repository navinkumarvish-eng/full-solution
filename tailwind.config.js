/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#E8EDF5',
          100: '#C9D5EA',
          200: '#93A9CE',
          300: '#5E7CB2',
          400: '#2A4E96',
          500: '#123D7A',
          600: '#0E2F60',
          700: '#0A2449',
          800: '#061B3A',
          900: '#04132B',
          950: '#020C1C',
        },
        brand: {
          green: '#078A3A',
          bright: '#16A34A',
          accent: '#D9FF00',
          light: '#F6F9FC',
          dark: '#065f46',
          blue: '#0ea5e9',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 24px -6px rgba(6, 27, 58, 0.10), 0 2px 8px -4px rgba(6, 27, 58, 0.06)',
        card: '0 10px 40px -12px rgba(6, 27, 58, 0.14)',
        glow: '0 0 40px -8px rgba(22, 163, 74, 0.35)',
        'glow-navy': '0 0 40px -8px rgba(18, 61, 122, 0.45)',
        brand: '0 10px 40px -12px rgba(7, 138, 58, 0.16)',
        'brand-lg': '0 20px 80px -24px rgba(7, 138, 58, 0.14)',
      },
      backgroundImage: {
        'grid-navy': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0z' fill='none'/%3E%3Cpath d='M40 0H0v40' stroke='%23ffffff' stroke-opacity='0.04' stroke-width='1'/%3E%3C/svg%3E\")",
        'dot-navy': "url(\"data:image/svg+xml,%3Csvg width='24' height='24' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1.2' fill='%23123D7A' fill-opacity='0.10'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
