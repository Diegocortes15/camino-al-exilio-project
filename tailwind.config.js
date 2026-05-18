/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: '#0a0907',
        ink2: '#13110e',
        bone: '#f3efe6',
        dust: '#b8b1a3',
        mint: '#6fe5c2',
        amber: '#f0a04b',
        crimson: '#e25b4a',
      },
      keyframes: {
        marq: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        marquee: 'marq 28s linear infinite',
        'marquee-fast': 'marq 2s linear infinite',
        'fade-in': 'fadeIn .3s ease',
      },
    },
  },
  plugins: [],
};
