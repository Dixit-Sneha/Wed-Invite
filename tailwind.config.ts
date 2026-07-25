import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF5EC',
        champagne: '#EAD9BE',
        peach: '#F3D9CC',
        rose: '#D9A79E',
        sage: '#A3B08C',
        lavender: '#CBBFE0',
        teal: {
          DEFAULT: '#1A6B5C',
          dark: '#0f4a3d',
          light: '#2D8B70',
        },
        gold: {
          DEFAULT: '#B98F51',
          light: '#D9BC8B',
          dark: '#8C6A38',
        },
        ink: {
          DEFAULT: '#3C3229',
          soft: '#6b5d4f',
        },
        gala: {
          black: '#121212',
          silver: '#C9C9C9',
          charcoal: '#232323',
        },
        maroon: '#8B1E2B',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        body: ['var(--font-manrope)', 'sans-serif'],
        script: ['var(--font-great-vibes)', 'cursive'],
      },
      borderRadius: {
        arch: '150px 150px 6px 6px',
      },
      keyframes: {
        draw: { to: { strokeDashoffset: '0' } },
        floatDown: {
          '0%': { transform: 'translateY(-10%) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(360deg)', opacity: '0' },
        },
        shimmer: {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        kenBurns: {
          '0%': { transform: 'scale(1) translateX(0)' },
          '50%': { transform: 'scale(1.06) translateX(-1%)' },
          '100%': { transform: 'scale(1) translateX(0)' },
        },
        mandalaRotate: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        heroIn: {
          from: { opacity: '0', transform: 'translateY(60px) skewY(3deg)' },
          to: { opacity: '1', transform: 'translateY(0) skewY(0deg)' },
        },
      },
      animation: {
        draw: 'draw 3.2s ease forwards',
        floatDown: 'floatDown linear forwards',
        shimmer: 'shimmer 3s ease-in-out infinite',
        kenBurns: 'kenBurns 20s ease-in-out infinite',
        mandala: 'mandalaRotate 40s linear infinite',
        pulseRing: 'pulseRing 1.5s ease-out infinite',
        heroIn: 'heroIn 1s cubic-bezier(0.22,1,0.36,1) forwards',
      },
    },
  },
  plugins: [],
};

export default config;
