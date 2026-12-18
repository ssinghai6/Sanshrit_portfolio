const coral = {
  50: '#fff4f1', 100: '#ffe5de', 200: '#ffcabd', 300: '#ffa58f', 400: '#ff8f73',
  500: '#ff7a59', 600: '#e85d3c', 700: '#c2462a', 800: '#9a3822', 900: '#7a2f1f',
}

module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Charcoal ground, off-white ink, one coral accent. secondary and accent
        // point at the same coral so the page stays one-accent.
        background: '#121417',
        surface: '#181b1f',
        primary: coral,
        secondary: coral,
        accent: coral,
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        // Labels used font-mono throughout; the new look sets them in Inter.
        mono: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Inter Tight"', '"Inter"', 'sans-serif'],
      },
      animation: {
        'blob': 'blob 7s infinite',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
    },
  },
  plugins: [],
}
