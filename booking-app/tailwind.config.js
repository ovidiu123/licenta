/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#f5f4f2',
          100: '#eae8e3',
          200: '#d4d0c8',
          300: '#b8b2a5',
          400: '#9a9080',
          500: '#7e7265',
          600: '#655a4f',
          700: '#504640',
          800: '#2e2820',
          900: '#1a1510',
          950: '#0d0b07',
        },
        amber: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        clay: {
          100: '#f5ede4',
          200: '#ead9cc',
          300: '#d4b89e',
          400: '#bf9472',
          500: '#a87048',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
        '4xl': '1.5rem',
      },
      boxShadow: {
        card: '0 2px 20px rgba(26,21,16,0.07), 0 1px 4px rgba(26,21,16,0.05)',
        'card-hover': '0 8px 40px rgba(26,21,16,0.13), 0 2px 8px rgba(26,21,16,0.08)',
        glow: '0 0 0 3px rgba(251,191,36,0.35)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
