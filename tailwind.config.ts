import type { Config } from 'tailwindcss';

// Design tokens taken 1:1 from the original stylesheet (:root in style.css).
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  // The original site ships its own minimal reset (see app/globals.css).
  // Tailwind's preflight would change button/heading defaults, so it is off.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        ivory: '#F1E3C9',
        gold: '#B89B6A',
        brown: '#392B20',
        sepia: '#4B3420',
        olive: '#777052',
        cream: '#F8ECD7',
        ink: '#1c1209',
      },
      fontFamily: {
        script: ['var(--font-pinyon)', 'Great Vibes', 'cursive'],
        display: ['var(--font-cormorant)', 'Georgia', 'Times New Roman', 'serif'],
        text: ['var(--font-eb-garamond)', 'Georgia', 'Times New Roman', 'serif'],
        label: ['var(--font-cinzel)', 'Georgia', 'Times New Roman', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
