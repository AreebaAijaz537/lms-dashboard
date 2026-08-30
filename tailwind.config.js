/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#1F2937',
        muted: '#6B7280',
        surface: '#F3F4F6',
        panel: '#FFFFFF',
        accent: '#1D6FB8',
        accentDark: '#15507F',
        border: '#E5E7EB',
        good: '#1E9E63',
        warn: '#D97706',
        bad: '#DC2626',
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 24, 40, 0.06), 0 1px 3px rgba(16, 24, 40, 0.08)',
      },
      borderRadius: {
        xl: '12px',
      },
    },
  },
  plugins: [],
};
