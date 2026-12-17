/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Warm Italian-summer palette
        paper: '#F3E9D6',      // aged cream paper
        paperDeep: '#E8D9BC',
        ink: '#2A211B',        // warm near-black
        apricot: '#E7A66B',
        peach: '#F0C3A0',
        terracotta: '#B4573A',
        olive: '#6B6B3F',
        sage: '#A3A983',
        dusk: '#3B2A2A',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"EB Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
        mono: ['"Special Elite"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        wideish: '0.18em',
        ultra: '0.32em',
      },
      transitionTimingFunction: {
        cine: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
