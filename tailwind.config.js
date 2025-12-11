/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        light: {
          bg: '#FFFFFF',
          primary: '#000000', // Black for headings in light mode
          secondary: '#4A5568',
          accent: '#3B82F6', // Blue like Vardhan
          card: '#F8FAFC',
          border: '#E2E8F0',
          heading: '#000000', // Black headings
          subheading: '#6B7280', // Gray subheadings
        },
        dark: {
          bg: '#0A1929', // Dark blue like Vardhan
          primary: '#FFFFFF', // White for headings in dark mode
          secondary: '#94A3B8',
          accent: '#60A5FA', // Light blue like Vardhan
          card: '#162236',
          border: '#1E293B',
          heading: '#FFFFFF', // White headings
          subheading: '#9CA3AF', // Light gray subheadings
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'gradient': 'gradient 8s ease infinite',
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

