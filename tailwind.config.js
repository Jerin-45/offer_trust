/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 60% Main Color: Midnight Black
        midnight: {
          950: '#050608',
          900: '#0A0B0E', // Main 60% Canvas
          850: '#0F1116',
          800: '#14171E', // Panel & Card Surface
          750: '#181C25',
          700: '#1E2330', // Deep Borders
          600: '#2A3142',
        },
        // 30% Second Color: Pure White & Crisp Luminance
        pure: {
          white: '#FFFFFF',
          silver: '#F1F5F9',
          slate: '#E2E8F0',
          muted: '#94A3B8',
        },
        // 10% Accent Color: Electric / Cyber Lime Green
        lime: {
          neon: '#CCFF00', // Signature Neon Lime
          400: '#D4FF00',
          500: '#CCFF00',
          600: '#A3E635',
          700: '#84CC16',
          800: '#65A30D',
          glow: 'rgba(204, 255, 0, 0.4)',
        },
        // Apple & Primary compatibility aliases mapped to 60-30-10 palette
        apple: {
          blue: '#CCFF00',       // Accent Electric Lime
          blueHover: '#D4FF00',
          indigo: '#A3E635',     // Accent Bright Lime
          purple: '#E2E8F0',     // Pure White Accent
          cyan: '#CCFF00',       // Cyber Lime
          mint: '#CCFF00',       // Lime Green (Verified)
          teal: '#A3E635',
          orange: '#FF9500',     // Alert Orange
          red: '#FF3B30',        // Destructive Coral Red
          textPrimary: '#FFFFFF', // 30% Pure White
          textSecondary: '#E2E8F0',
          textMuted: '#94A3B8',
          canvas: '#0A0B0E',     // 60% Midnight Black
          card: 'rgba(20, 23, 30, 0.75)',
          glassBorder: 'rgba(255, 255, 255, 0.1)',
          subtleBorder: 'rgba(255, 255, 255, 0.08)',
        },
        primary: {
          50: '#F7FEE7',
          100: '#ECFCCB',
          200: '#D9F99D',
          300: '#BEF264',
          400: '#D4FF00',
          500: '#CCFF00',       // Electric Lime
          600: '#A3E635',
          700: '#84CC16',
          800: '#65A30D',
          900: '#4D7C0F',
        },
        surface: {
          50: '#0A0B0E',
          100: '#0F1116',
          200: '#14171E',
        },
        success: {
          50: '#F7FEE7',
          500: '#CCFF00',       // Lime Green
          600: '#A3E635',
        },
        warning: {
          50: '#FFF8E6',
          500: '#FF9500',
          600: '#E08200',
        },
        danger: {
          50: '#FEECEB',
          500: '#FF3B30',
          600: '#D92D20',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', '-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', 'sans-serif'],
      },
      boxShadow: {
        'glass-sm': '0 4px 16px 0 rgba(0, 0, 0, 0.4)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.6), 0 0 1px 1px rgba(255, 255, 255, 0.08)',
        'glass-lg': '0 16px 48px -8px rgba(0, 0, 0, 0.8), 0 0 1px 1px rgba(255, 255, 255, 0.12)',
        'glass-hover': '0 20px 40px -12px rgba(0, 0, 0, 0.9), 0 0 25px rgba(204, 255, 0, 0.25)',
        'glow-lime': '0 0 25px -2px rgba(204, 255, 0, 0.45)',
        'glow-lime-lg': '0 0 45px -4px rgba(204, 255, 0, 0.65)',
        'glow-white': '0 0 30px -4px rgba(255, 255, 255, 0.35)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'glow-lime': {
          '0%': { boxShadow: '0 0 15px rgba(204, 255, 0, 0.25)' },
          '100%': { boxShadow: '0 0 35px rgba(204, 255, 0, 0.65)' },
        },
        'neon-pulse': {
          '0%, 100%': { opacity: '1', filter: 'drop-shadow(0 0 10px #CCFF00)' },
          '50%': { opacity: '0.6', filter: 'drop-shadow(0 0 3px #CCFF00)' },
        },
        'radar-ping': {
          '0%': { transform: 'scale(0.95)', opacity: '0.8' },
          '70%, 100%': { transform: 'scale(2.4)', opacity: '0' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        }
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        'glow-lime': 'glow-lime 2s ease-in-out infinite alternate',
        'neon-pulse': 'neon-pulse 2.5s ease-in-out infinite',
        'radar-ping': 'radar-ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        shimmer: 'shimmer 2.5s infinite linear',
      },
      backdropBlur: {
        xs: '2px',
        '2xl': '24px',
        '3xl': '40px',
      }
    },
  },
  plugins: [],
}
