/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F6F0E4',
        paper: '#FFFDF8',
        ink: '#2B2118',
        muted: '#857A6C',
        line: '#E4DACA',
        yolk: '#F2B134',
        teal: '#2A7F8E',
        coral: '#E0684B',
        frame: '#1F1913',
        frame2: '#2C241C',
        cream: '#F7EFE2',
        sand: '#CDBFA9',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
