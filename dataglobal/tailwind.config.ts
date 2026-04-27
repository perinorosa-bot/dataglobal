import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        red:    '#C8102E',
        navy:   '#1B2A4A',
        border: '#E2E2E2',
        // Temas
        energia:  '#D4540A',
        terra:    '#2A6B3C',
        publicos: '#1A4F8A',
        comercio: '#6B2FA0',
        guerra:   '#C8102E',
        drogas:   '#0A7B6E',
        economia: '#8B1A1A',
      },
      fontFamily: {
        display: ['"Libre Caslon Display"', 'Georgia', 'serif'],
        serif:   ['"Libre Caslon Text"', 'Georgia', 'serif'],
        sans:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"DM Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
