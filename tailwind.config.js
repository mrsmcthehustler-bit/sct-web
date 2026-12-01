/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        terminal: {
          dark: '#060911',
          surface: '#0B111E',
          card: '#101829',
          elevated: '#162137',
          border: '#1F2E48',
          stroke: '#1D2B44',
        },
        brand: {
          cyan: '#22D3EE',
          blue: '#3B82F6',
          neutral: '#60A5FA',
          gold: '#F59E0B',
          violet: '#8B5CF6',
          bull: '#10B981',
          bear: '#F43F5E',
          warn: '#F59E0B',
          purple: '#D500F9',
          orange: '#FF6D00',
        },
        ink: {
          primary: '#F8FAFC',
          secondary: '#94A3B8',
          muted: '#64748B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
