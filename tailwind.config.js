/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  // 组件里通过模板字符串动态拼接的类名无法被静态扫描，需显式保留
  safelist: [
    'ball--red',
    'ball--blue',
    'ball--sm',
    'ball--md',
    'ball--lg',
    'ball--hero',
    'numbers-row--hero',
    'stat-fill--red',
    'stat-fill--blue',
  ],
  theme: {
    extend: {
      colors: {
        // 墨色层次：从最深的背景到浮起的卡片表面
        ink: {
          950: '#0a0908',
          900: '#0f0d0b',
          850: '#151210',
          800: '#1b1713',
          700: '#262019',
          600: '#332b21',
        },
        // 香槟金：品牌主强调色
        gold: {
          100: '#f7eed9',
          200: '#eedcb4',
          300: '#e2c68c',
          400: '#cfa862',
          500: '#b8904a',
          600: '#8f6c34',
          700: '#654b23',
        },
        // 宝石红 / 宝石蓝：号码球与数据强调
        crimson: {
          300: '#e8797f',
          400: '#d24b53',
          500: '#b8303a',
          600: '#8e1f28',
        },
        royal: {
          300: '#7fa8e8',
          400: '#4a80cf',
          500: '#2c5fae',
          600: '#1c3f7a',
        },
        // 文本层次
        parchment: '#f3ece0',
        muted: '#a69c8c',
        faint: '#6f675c',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'PingFang SC',
          'Microsoft YaHei',
          'sans-serif',
        ],
        display: [
          'Songti SC',
          'STSong',
          'Noto Serif CJK SC',
          'Source Han Serif SC',
          'Georgia',
          'serif',
        ],
        serif: ['Georgia', 'Times New Roman', 'serif'],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
      boxShadow: {
        surface: '0 18px 50px -24px rgba(0, 0, 0, 0.9)',
        gold: '0 12px 34px -12px rgba(207, 168, 98, 0.42)',
        ball: 'inset 0 1px 2px rgba(255,255,255,.55), inset 0 -8px 16px rgba(0,0,0,.38), 0 8px 20px rgba(0,0,0,.5)',
      },
      backgroundImage: {
        'gold-sheen': 'linear-gradient(120deg, #f7eed9 0%, #e2c68c 38%, #cfa862 62%, #a37b3c 100%)',
        'surface-fade': 'linear-gradient(155deg, rgba(255,255,255,.045), rgba(255,255,255,.008))',
      },
      keyframes: {
        'ball-rise': {
          '0%': { transform: 'translateY(0) scale(1)' },
          '45%': { transform: 'translateY(-14px) scale(1.045)' },
          '100%': { transform: 'translateY(0) scale(1)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'ball-rise': 'ball-rise .55s cubic-bezier(.2,.8,.25,1) both',
        'fade-up': 'fade-up .6s cubic-bezier(.2,.8,.25,1) both',
        'fade-in': 'fade-in .5s ease both',
        shimmer: 'shimmer 4s linear infinite',
        'float-slow': 'float-slow 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
