/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
    "./src/pages/LashBeauty/**/*.{js,jsx}",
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
        'lb-primary': '#96734b',
        'lb-secondary': '#6e5233',
        'lb-accent': '#6e5233',
        'lb-ink': '#1c1713',
        'lb-ink-soft': '#5a4c3f',
        'lb-cream': '#f7f0e6',
        'lb-beige': '#ece0d0',
        'lb-nude': '#d9c3ab',
        'lb-sand': '#c3a17c',
        'lb-bronze': '#96734b',
        'lb-bronze-deep': '#6e5233',
        'lb-paper': '#fdf9f2',
        'lb-error': '#96402e',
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
        'lb-display': ['"Playfair Display"', 'Georgia', 'serif'],
        'lb-body': ['Inter', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 12px rgba(26, 60, 143, 0.08)',
      },
      backgroundImage: {
        'lb-grain':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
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
        'lb-hero': { from: { transform: 'scale(1.08)' } },
        'lb-gallery': { from: { opacity: '0', transform: 'translateY(14px) scale(0.985)' } },
        'lb-fade': { from: { opacity: '0' } },
        'lb-fig': { from: { opacity: '0', transform: 'scale(0.97) translateY(10px)' } },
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
        'lb-hero': 'lb-hero 2.4s cubic-bezier(0.22,0.61,0.28,1) both',
        'lb-gallery': 'lb-gallery 0.5s cubic-bezier(0.22,0.61,0.28,1) both',
        'lb-fade': 'lb-fade 0.3s cubic-bezier(0.22,0.61,0.28,1) both',
        'lb-fig': 'lb-fig 0.45s cubic-bezier(0.22,0.61,0.28,1) both',
      }
    },
  },
  plugins: [],
}
