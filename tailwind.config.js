/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],   // classes inside the <script> template strings are picked up too
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        bridge: {
          bg: '#0B1120',
          panel: '#111827',
          card: '#162033',
          border: '#1E293B',
          cyan: '#38BDF8',
          amber: '#F59E0B',
          emerald: '#10B981',
          coral: '#F43F5E',
        },
      },
    },
  },
};
