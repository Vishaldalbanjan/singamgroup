/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        singam: {
          navy: '#0B1F3A',
          'navy-deep': '#061324',
          'navy-light': '#132B4F',
          dark: '#071527',
          gold: '#D4AF37',
          'gold-light': '#E8CA65',
          'gold-dark': '#B89326',
          amber: '#F59E0B',
          slate: '#F4F6F9',
          'slate-border': '#E2E8F0',
          steel: '#2B4C7E',
          'steel-light': '#EBF2FA',
          charcoal: '#1E293B',
          subtle: '#64748B'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Kannada"', 'Inter', 'sans-serif'],
        display: ['Montserrat', '"Plus Jakarta Sans"', '"Noto Sans Kannada"', 'sans-serif'],
        royal: ['"Cinzel"', 'Montserrat', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      boxShadow: {
        'corporate': '0 20px 40px -15px rgba(11, 31, 58, 0.12)',
        'corporate-hover': '0 25px 50px -12px rgba(11, 31, 58, 0.22)',
        'gold-glow': '0 10px 30px -5px rgba(212, 175, 55, 0.3)',
      }
    },
  },
  plugins: [],
}
