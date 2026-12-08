/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        anthracite: {
          DEFAULT: '#22252A',
          deep: '#17191D',
          surface: '#2A2E35',
          border: '#343942',
          muted: '#8E95A2',
        },
        petrol: {
          DEFAULT: '#2D6A68',
          light: '#3B8986',
          glow: '#48A9A6',
          dark: '#1E4A48',
          tint: '#EBF3F2',
        },
        signal: {
          DEFAULT: '#E04F26',
          hover: '#F05A30',
          dark: '#C13F1B',
          tint: '#FDF0EC',
        },
        slatebg: {
          DEFAULT: '#F4F6F7',
          pure: '#FFFFFF',
          line: '#DFE4E7',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'executive': '0 20px 50px -15px rgba(23, 25, 29, 0.12)',
        'glow-petrol': '0 0 40px -10px rgba(45, 106, 104, 0.45)',
        'glow-signal': '0 12px 32px -8px rgba(224, 79, 38, 0.45)',
      },
      backgroundImage: {
        'blueprint-dark':
          'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
        'blueprint-light':
          'linear-gradient(to right, rgba(34,37,42,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,37,42,0.045) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
