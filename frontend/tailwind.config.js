/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'weed-green': '#4ade80',
        'weed-dark': '#16a34a',
        'weed-light': '#86efac',
        'pack-gold': '#fbbf24',
        'pack-purple': '#a855f7',
        'pack-blue': '#3b82f6',
        'pack-green': '#10b981',
        'pack-gray': '#6b7280',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 3s linear infinite',
        'grow': 'grow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        grow: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.1)' },
        }
      }
    },
  },
  plugins: [],
}

