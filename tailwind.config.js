/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1a3c8f', dark: '#122a6b', light: '#2a52b5' },
        accent: { DEFAULT: '#10b981', dark: '#059669' },
        dark: { DEFAULT: '#0f172a', 2: '#1e293b', 3: '#334155' },
        bg: '#ffffff',
        'bg-soft': '#f8fafc',
        text: '#1e293b',
        'text-muted': '#64748b',
        'text-light': '#94a3b8',
        border: '#e2e8f0',
        'ct-pink': '#FF3CAC',
        'ct-black': '#000000',
        'ct-l-black': '#0F0F0F',
        'ct-gray': '#999999',
        'ct-d-gray': '#4D4D4D',
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        'so-heading': ['Outfit', 'Montserrat', 'sans-serif'],
        'so-body': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        'vj-serif': ['Playfair Display', 'Georgia', 'serif'],
        'vj-sans': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        'ct-title': ['Alexandria', 'sans-serif'],
        'ct-body': ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 12px rgba(26, 60, 143, 0.08)',
      },
      keyframes: {
        fadeup: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadein: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        float: {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
          '100%': { transform: 'translateY(0px)' },
        },
        'vj-fade-up': {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'vj-fade-in': {
          from: { opacity: '0', visibility: 'hidden' },
          to: { opacity: '1', visibility: 'visible' },
        },
        'vj-scale-in': {
          from: { transform: 'scale(0.9)' },
          to: { transform: 'scale(1)' },
        },
        'sp-fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'sp-slide-in': {
          from: { transform: 'translateY(-20px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        'sp-slide-in-right': {
          from: { transform: 'translateX(100%)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
      },
      animation: {
        fadeup: 'fadeup 0.6s ease both',
        fadein: 'fadein 0.5s ease both',
        float: 'float 6s ease-in-out infinite',
        'vj-fade-up': 'vj-fade-up 1s ease forwards',
        'vj-fade-in': 'vj-fade-in 0.3s ease forwards',
        'vj-scale-in': 'vj-scale-in 0.3s ease forwards',
        'sp-fade-in': 'sp-fade-in 0.2s ease',
        'sp-slide-in': 'sp-slide-in 0.3s ease',
        'sp-slide-in-right': 'sp-slide-in-right 0.3s ease',
      }
    },
  },
  plugins: [],
}