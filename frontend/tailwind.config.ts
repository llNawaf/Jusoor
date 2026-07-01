import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#062B49' },
        orange: { DEFAULT: '#C86B4A' },
        lavender: { DEFAULT: '#958CCB' },
        background: '#F7F7F7',
        card: '#FFFFFF',
        border: '#E7E2EA',
        muted: '#6B7280',
      }
    },
  },
  plugins: [],
}
export default config
