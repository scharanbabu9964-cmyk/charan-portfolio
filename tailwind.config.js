/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        hw: {
          bg: '#0A0E17',
          surface: '#141B2A',
          elevated: '#1B2438',
          text: '#E8EDF5',
          muted: '#94A3B8',
          amber: '#FFB020',
          teal: '#2DD4BF'
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      }
    }
  },
  plugins: []
};
