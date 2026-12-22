/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Design system original do LashBeauty (LashBeauty-legacy/src/variables.css)
        'lb-primary': '#0f172a',
        'lb-secondary': '#334155',
        'lb-accent': '#d97706',
        'lb-ink': '#0f172a',
        'lb-ink-soft': '#475569',
        'lb-cream': '#f8fafc',
        'lb-beige': '#f1f5f9',
        'lb-nude': '#e2e8f0',
        'lb-sand': '#cbd5e1',
        'lb-bronze': '#94a3b8',
        'lb-bronze-deep': '#64748b',
        'lb-paper': '#ffffff',
        'lb-error': '#dc2626',
      },
      fontFamily: {
        'lb-display': ['Inter', 'system-ui', 'sans-serif'],
        'lb-body': ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'lb-grain':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        'lb-hero': { from: { transform: 'scale(1.08)' } },
        'lb-gallery': { from: { opacity: '0', transform: 'translateY(14px) scale(0.985)' } },
        'lb-fade': { from: { opacity: '0' } },
        'lb-fig': { from: { opacity: '0', transform: 'scale(0.97) translateY(10px)' } },
      },
      animation: {
        'lb-hero': 'lb-hero 2.4s cubic-bezier(0.22,0.61,0.28,1) both',
        'lb-gallery': 'lb-gallery 0.5s cubic-bezier(0.22,0.61,0.28,1) both',
        'lb-fade': 'lb-fade 0.3s cubic-bezier(0.22,0.61,0.28,1) both',
        'lb-fig': 'lb-fig 0.45s cubic-bezier(0.22,0.61,0.28,1) both',
      },
    },
  },
  plugins: [],
}
