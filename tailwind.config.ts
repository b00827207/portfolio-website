import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Editorial luxury palette
        'editorial': {
          'bg': '#FAFAF8',        // Warm white background
          'bg-dark': '#0D0D0D',   // Dark sections
          'text': '#1A1A1A',      // Primary text
          'text-secondary': '#6B6B6B', // Secondary text
          'accent': '#C8102E',    // Deep red accent
          'border': '#E5E5E5',    // Light borders
          'card': '#FFFFFF',      // Card backgrounds
        },
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['DM Sans', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'h1': ['56px', { lineHeight: '1.2', fontWeight: '700' }],
        'h2': ['44px', { lineHeight: '1.2', fontWeight: '700' }],
        'h3': ['32px', { lineHeight: '1.3', fontWeight: '700' }],
        'h4': ['24px', { lineHeight: '1.4', fontWeight: '600' }],
        'body': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'small': ['14px', { lineHeight: '1.5', fontWeight: '400' }],
      },
      spacing: {
        'section': '80px',
        'section-sm': '48px',
      },
      boxShadow: {
        'editorial': '0 8px 24px rgba(0, 0, 0, 0.08)',
        'editorial-hover': '0 16px 32px rgba(0, 0, 0, 0.12)',
        'editorial-lg': '0 20px 48px rgba(0, 0, 0, 0.15)',
      },
      borderRadius: {
        'editorial': '8px',
      },
      backgroundImage: {
        'gradient-editorial': 'linear-gradient(135deg, #FAFAF8 0%, #F5F5F3 100%)',
      },
    },
  },
  plugins: [],
}
export default config
