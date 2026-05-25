/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy:          '#0B1120',
        'navy-mid':    '#111827',
        'navy-card':   '#162040',
        'navy-light':  '#1E3060',
        'navy-border': '#243570',
        blue:          '#4169E1',
        'blue-light':  '#6B8FFF',
        'blue-pale':   '#EEF2FF',
        'blue-dim':    '#C7D4FF',
        silver:        '#F0F4FF',
        'silver-dark': '#D8E0F0',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'Georgia', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
