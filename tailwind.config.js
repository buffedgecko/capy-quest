/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        game: {
          dark: '#0a0a1a',
          panel: '#151530',
          border: '#2a2a5a',
          gold: '#ffd700',
          crystal: '#00d4ff',
          hp: '#ff4444',
          mana: '#4444ff'
        }
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'shake': 'shake 0.5s ease-in-out',
        'bounce-in': 'bounce-in 0.5s ease-out'
      }
    }
  },
  plugins: []
}
