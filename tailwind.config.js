/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#111315',
        slateMuted: '#5E656E',
        surface: '#F6F7F8',
        amberGlow: '#D9822B',
      },
      boxShadow: {
        booking: '0 24px 60px -12px rgba(17, 19, 21, 0.28)',
        card: '0 10px 30px -10px rgba(17, 19, 21, 0.08)',
      },
    },
  },
  plugins: [],
};
