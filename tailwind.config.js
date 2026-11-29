/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Modern SaaS Agency Palette
        // 1. Bold Royal Blue Palette (#2B2BFF)
        royal: {
          50: '#F0F2FF',
          100: '#E2E6FF',
          200: '#C7CEFF',
          300: '#9EA8FF',
          400: '#6E78FF',
          500: '#2B2BFF', // Signature Royal Blue
          600: '#1A1AFF',
          700: '#1212C7',
          800: '#0F0F80',
          900: '#0A0A54',
          glow: 'rgba(43, 43, 255, 0.45)',
        },
        // 2. Neon Green Palette (#39FF14)
        neon: {
          green: '#39FF14', // Signature Neon Green
          400: '#5AFF3B',
          500: '#39FF14',
          600: '#32E612',
          700: '#26B30C',
          800: '#1B8008',
          glow: 'rgba(57, 255, 20, 0.55)',
        },
        // 3. Dark Navy Text & Accents (#0A1128)
        navy: {
          950: '#050914',
          900: '#0A1128', // Signature Dark Navy Text
          850: '#0E1736',
          800: '#141E46',
          700: '#1E2D69',
          600: '#2A3F8F',
          500: '#3853B8',
          400: '#64748B', // Secondary text
          300: '#94A3B8', // Muted text
          200: '#CBD5E1',
          100: '#E2E8F0',
          50: '#F8FAFC',
        },
        // 4. Clean White and Light-Blue Canvas (#FFFFFF & #F4F7FF)
        canvas: {
          white: '#FFFFFF',
          light: '#F4F7FF',
          blue: '#EDF2FF',
          subtle: '#E8EFFF',
          card: '#FFFFFF',
        },
        // Compatibility Aliases for components
        lime: {
          neon: '#39FF14',
          500: '#39FF14',
          glow: 'rgba(57, 255, 20, 0.5)',
        },
        midnight: {
          950: '#0A1128',
          900: '#0A1128',
          850: '#0E1736',
          800: '#141E46',
        },
        primary: {
          50: '#F0F2FF',
          100: '#E2E6FF',
          500: '#2B2BFF',
          600: '#1A1AFF',
          700: '#1212C7',
        },
        success: {
          500: '#39FF14',
          600: '#32E612',
        },
        warning: {
          500: '#FF9500',
        },
        danger: {
          500: '#FF3B30',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Roboto Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        heading: ['"JetBrains Mono"', '"Roboto Mono"', 'monospace'],
      },
      boxShadow: {
        'glow-green': '0 0 25px -2px rgba(57, 255, 20, 0.5)',
        'glow-green-lg': '0 0 45px -4px rgba(57, 255, 20, 0.75)',
        'glow-blue': '0 0 30px -4px rgba(43, 43, 255, 0.45)',
        'glow-blue-lg': '0 0 50px -6px rgba(43, 43, 255, 0.65)',
        'saas-card': '0 10px 30px -10px rgba(10, 17, 40, 0.08), 0 0 1px 1px rgba(43, 43, 255, 0.08)',
        'saas-hover': '0 20px 40px -15px rgba(43, 43, 255, 0.15), 0 0 25px rgba(57, 255, 20, 0.35)',
        'saas-sticky': '0 8px 32px 0 rgba(10, 17, 40, 0.12), 0 1px 2px 0 rgba(43, 43, 255, 0.08)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'doodle-float': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(4deg)' },
        },
        'doodle-float-alt': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(10px) rotate(-4deg)' },
        },
        'pulse-green': {
          '0%, 100%': { opacity: '1', filter: 'drop-shadow(0 0 12px #39FF14)' },
          '50%': { opacity: '0.6', filter: 'drop-shadow(0 0 4px #39FF14)' },
        },
        'wave-drift': {
          '0%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(-2%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        }
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        'doodle-float': 'doodle-float 5s ease-in-out infinite',
        'doodle-float-alt': 'doodle-float-alt 6s ease-in-out infinite',
        'pulse-green': 'pulse-green 2.5s ease-in-out infinite',
        'wave-drift': 'wave-drift 8s ease-in-out infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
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
