module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#E83B65',
          hover: '#D92F59',
          text: '#222222',
          secondary: '#555555',
          muted: '#888888',
          cream: '#FFF9F1',
          border: '#F8EBD8',
          divider: '#F5E6D0',
          accent: '#FFE8C5',
        },
      },
      fontFamily: { sans: ['Roboto Condensed', 'Roboto', 'Arial', 'sans-serif'] },
      borderRadius: { card: '12px', field: '8px', button: '8px' },
      spacing: { 18: '72px', 22: '88px' },
    },
  },
  plugins: [],
};
