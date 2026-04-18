import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#2f3d45',
        mist: '#edf2f2',
        shell: '#f7f3ed',
        sage: '#d8e3dd',
        lake: '#d9e6eb',
        line: '#d9ddd9',
      },
      boxShadow: {
        soft: '0 16px 40px rgba(47, 61, 69, 0.08)',
        panel: '0 10px 30px rgba(47, 61, 69, 0.08)',
      },
      backgroundImage: {
        'paper-wash': 'radial-gradient(circle at top left, rgba(255,255,255,0.85), rgba(237,242,242,0.55) 35%, rgba(216,227,221,0.4) 70%, rgba(247,243,237,0.8))',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
