/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'gf-base':      '#0F1419',
        'gf-surface':   '#161B22',
        'gf-elevated':  '#1C2128',
        'gf-coral':     '#E06C5A',
        'gf-coral-light':'#F08070',
        'gf-teal':      '#2DD4A7',
        'gf-teal-dark': '#0D9488',
        'gf-cream':     '#F5F0E8',
        'gf-muted':     '#9CA3AF',
        'gf-warm':      '#8B7355',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      fontSize: {
        '10xl': ['8rem',   { lineHeight: '0.9',  letterSpacing: '-0.03em' }],
        '9xl':  ['6.5rem', { lineHeight: '0.92', letterSpacing: '-0.03em' }],
        '8xl':  ['5rem',   { lineHeight: '0.95', letterSpacing: '-0.02em' }],
      },
      backgroundImage: {
        'coral-gradient': 'linear-gradient(135deg, #E06C5A 0%, #F08070 100%)',
        'teal-gradient':  'linear-gradient(135deg, #2DD4A7 0%, #0D9488 100%)',
        'surface-gradient': 'linear-gradient(180deg, rgba(15,20,25,0.0) 0%, rgba(15,20,25,0.7) 60%, rgba(15,20,25,1) 100%)',
      },
      boxShadow: {
        'coral': '0 4px 24px -6px rgba(224,108,90,0.4)',
        'teal':  '0 4px 24px -6px rgba(45,212,167,0.3)',
        'soft':  '0 2px 8px rgba(0,0,0,0.15)',
      },
      backdropBlur: {
        'sm': '12px',
        'md': '20px',
        'lg': '28px',
      },
      animation: {
        'marquee': 'marqueeLeft 28s linear infinite',
        'float':   'floatBadge 4s ease-in-out infinite',
        'pulse-coral': 'coral-pulse 3s ease-in-out infinite',
      },
      keyframes: {
        marqueeLeft: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        floatBadge: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-6px)' },
        },
        'coral-pulse': {
          '0%, 100%': { opacity: '0.7', transform: 'scale(1)' },
          '50%':       { opacity: '1',   transform: 'scale(1.03)' },
        },
      },
    },
  },
  plugins: [],
};