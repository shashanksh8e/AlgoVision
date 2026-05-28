/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      colors: {
        surface: {
          DEFAULT: '#0a0a0f',
          elevated: '#12121a',
          card: 'rgba(255,255,255,0.04)',
        },
        accent: {
          DEFAULT: '#6366f1',
          light: '#818cf8',
          glow: '#a5b4fc',
        },
        mint: '#34d399',
        coral: '#f472b6',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(ellipse at top, rgba(99,102,241,0.15), transparent 50%)',
        'mesh': 'linear-gradient(135deg, #0a0a0f 0%, #12121a 50%, #0f0f18 100%)',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
        glow: '0 0 40px rgba(99,102,241,0.25)',
      },
    },
  },
  plugins: [],
}
