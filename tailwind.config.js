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
        'handwritten': ['Kalam', 'cursive'],
      },
      colors: {
        'charcoal': '#0C0F17',
        'primary': '#6366F1', // Indigo
        'secondary': '#8B5CF6', // Purple
        'accent': '#06B6D4', // Cyan
        'dark-gray': '#1A1D29',
        'light-gray': '#2A2D3A',
        'warm-gray': '#374151',
        'cool-gray': '#4B5563',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-in-out',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 226, 197, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(0, 226, 197, 0.6)' },
        },
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}
