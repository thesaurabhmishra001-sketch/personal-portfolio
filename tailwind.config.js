module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      borderRadius: {
        sm: '0.25rem',
        DEFAULT: '0.25rem',
        md: '0.375rem',
        lg: '0.5rem',
        full: '9999px',
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif']
      },
      boxShadow: {
        glass: '0 24px 120px rgba(15, 23, 42, 0.35)',
        glow: '0 0 40px rgba(56, 189, 248, 0.18)',
        soft: '0 24px 60px rgba(15, 23, 42, 0.28)'
      },
      colors: {
        ink: '#020617',
        rose: '#fb7185',
        electric: '#7c3aed'
      },
      backgroundImage: {
        'grid-lines': 'linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px)',
        'hero-grid': 'radial-gradient(circle at top left, rgba(56,189,248,0.15), transparent 32%), radial-gradient(circle at bottom right, rgba(168,85,247,0.16), transparent 28%)'
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseSlow: 'pulse 3s ease-in-out infinite'
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' }
        }
      }
    }
  },
  plugins: []
};
