/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary:   { DEFAULT: '#2563EB', light: '#3B82F6', dark: '#1D4ED8' },
        secondary: { DEFAULT: '#10B981', light: '#34D399', dark: '#059669' },
        accent:    { DEFAULT: '#F59E0B', light: '#FCD34D', dark: '#D97706' },
        deep:      { DEFAULT: '#1E1B4B', light: '#312E81', dark: '#0F0E2B' },
        surface:   { DEFAULT: '#F8FAFC', card: '#FFFFFF', border: '#E2E8F0' },
        code:      { bg: '#0F172A', text: '#E2E8F0' },
      },
      fontFamily: {
        sans: ['Pretendard', 'Noto Sans KR', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease-out forwards',
        'fade-in':    'fadeIn 0.4s ease-out forwards',
        'slide-left': 'slideLeft 0.5s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'bounce-slow':'bounce 2s infinite',
        'count-up':   'countUp 1.5s ease-out forwards',
      },
      keyframes: {
        fadeUp:    { '0%': { opacity: '0', transform: 'translateY(24px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeIn:    { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideLeft: { '0%': { opacity: '0', transform: 'translateX(-24px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        countUp:   { '0%': { opacity: '0', transform: 'translateY(10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      backgroundImage: {
        'hero-gradient':    'linear-gradient(135deg, #1E1B4B 0%, #1D4ED8 50%, #0F172A 100%)',
        'card-gradient':    'linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%)',
        'accent-gradient':  'linear-gradient(90deg, #F59E0B, #EF4444)',
        'green-gradient':   'linear-gradient(135deg, #059669, #10B981)',
        'blue-gradient':    'linear-gradient(135deg, #1D4ED8, #2563EB)',
      },
    },
  },
  plugins: [],
};
