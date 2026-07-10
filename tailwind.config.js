/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#050814',
          900: '#0A1128',
          800: '#0F1B3C',
          700: '#1B2A5E',
          600: '#2C3E75',
          500: '#3D5494',
        },
        electric: {
          300: '#75A4FF',
          400: '#4F8CFF',
          500: '#2E6BFF',
          600: '#1A4DCC',
          700: '#0D3399',
        },
        risk: {
          low: '#10B981', // Emerald
          medium: '#F59E0B', // Amber
          high: '#EF4444', // Red
          critical: '#7F1D1D', // Dark Red
        }
      },
      fontFamily: {
        sans: ['Inter', 'Sora', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'glowPulse 2s infinite',
        'fade-in': 'fadeIn 0.3s ease-out forwards',
        'slide-in': 'slideIn 0.3s ease-out forwards',
        'slide-left': 'slideLeft 0.3s ease-out forwards',
        'slide-right': 'slideRight 0.3s ease-out forwards',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(46, 107, 255, 0.1), 0 0 10px rgba(46, 107, 255, 0.05)' },
          '50%': { boxShadow: '0 0 15px rgba(46, 107, 255, 0.3), 0 0 20px rgba(46, 107, 255, 0.15)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(10px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideRight: {
          '0%': { transform: 'translateX(-10px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
