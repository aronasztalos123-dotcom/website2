import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        anthracite: {
          DEFAULT: '#1C1008',
          light: '#2C1A0A',
          dark: '#0E0804',
        },
        metal: {
          DEFAULT: '#A89070',
          light: '#C8AE90',
        },
        cta: {
          DEFAULT: '#8D493A',
          hover: '#6D3328',
          light: '#A0594A',
        },
        'off-white': '#F8EDE3',
        cream: '#F8EDE3',
        'cream-dark': '#EFE1CF',
        'text-primary': '#1C1008',
        'text-muted': '#7A6550',
      },
      fontFamily: {
        serif: ['DM Serif Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-in': 'slideIn 0.5s ease-out forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'metal-texture': 'linear-gradient(135deg, #A89070 0%, #C8AE90 50%, #A89070 100%)',
      },
      screens: {
        'xs': '375px',
      },
    },
  },
  plugins: [],
};

export default config;
