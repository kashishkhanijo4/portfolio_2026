/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#f1f5f9',
        accent: '#6366f1',
        secondary: '#94a3b8',
        dark: '#0a0a0f',
        surface: '#111827',
      },
    },
  },
  plugins: [],
}
