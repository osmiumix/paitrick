/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'ai-blue': '#00a8ff',
        'ai-blue-dark': '#0055cc',
        'gold': '#ffd700',
        'gold-dark': '#c9a050',
        'chrome': '#b0b8c8',
        'chrome-dark': '#8892a0',
        'text-light': '#e8eaf0',
        'text-muted': '#7a8899',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
