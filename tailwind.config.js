/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0B0A',
        surface: '#111311',
        panel: '#151815',
        line: '#262B26',
        ink: '#EAECE8',
        muted: '#8D948A',
        lime: {
          acid: '#C6FF3E',
          dim: '#96C926',
        },
        status: {
          offline: '#FF5A4E',
          partial: '#F5B942',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
