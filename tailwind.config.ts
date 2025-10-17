import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#e2b714',
        'primary-hover': '#f0c138',
        background: '#323437',
        surface: '#2c2e31',
        'text-main': '#d1d0c5',
        'text-subtle': '#646669',
        'text-disabled': '#4a4c4f',
        error: '#ca4754',
        success: '#7e9722',
      },
      fontFamily: {
        sans: ['Roboto Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
export default config
