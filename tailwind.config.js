/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      colors: {
        ink: '#080809',
        'ink-2': '#0f0f11',
        surface: '#161618',
        border: '#232328',
        em: '#f5f5f7',
        muted: '#6e6e80',
        subtle: '#3a3a45',
        accent: '#30d158',
        'accent-blue': '#0a84ff',
        'accent-pink': '#ff375f',
      },
    },
  },
  plugins: [],
}
