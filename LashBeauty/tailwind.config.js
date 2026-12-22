/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Design system original do LashBeauty (LashBeauty-legacy/src/variables.css)
        'lb-primary': '#96734b',
        'lb-secondary': '#6e5233',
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
        'lb-display': ['"Playfair Display"', 'Georgia', 'serif'],
        'lb-body': ['Inter', '"Helvetica Neue"', 'Arial', 'sans-serif'],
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
