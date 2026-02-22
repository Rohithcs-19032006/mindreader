/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        calm: {
          blue: '#4f7cac',
          green: '#5c9a7b',
          purple: '#8b7eaa',
          navy: '#1e2d4a',
          sky: '#e8f4f8',
          mint: '#d4edda',
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        breathe: 'breathe 8s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
          '100%': { transform: 'translateY(0)' },
        },
        breathe: {
          '0%': { transform: 'scale(1)', opacity: '0.8' },
          '50%': { transform: 'scale(1.15)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '0.8' },
        },
        'pulse-soft': {
          '0%': { opacity: '1' },
          '50%': { opacity: '0.7' },
          '100%': { opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-calm': 'linear-gradient(135deg, #4f7cac 0%, #5c9a7b 50%, #8b7eaa 100%)',
        'gradient-dark': 'linear-gradient(180deg, #1e2d4a 0%, #2d3d5a 50%, #1a1a2e 100%)',
      },
    },
  },
  plugins: [],
};
