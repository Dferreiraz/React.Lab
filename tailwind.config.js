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
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        'so-heading': ['Outfit', 'Montserrat', 'sans-serif'],
        'so-body': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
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
      },
      animation: {
        fadeup: 'fadeup 0.6s ease both',
        fadein: 'fadein 0.5s ease both',
        float: 'float 6s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}