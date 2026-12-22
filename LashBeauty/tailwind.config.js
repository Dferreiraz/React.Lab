/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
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
    },
  },
  plugins: [],
}
