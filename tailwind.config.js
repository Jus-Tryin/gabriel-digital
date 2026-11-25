/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./gabi.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        signalBlue: '#0055FF',
        tealAccent: '#00CCCC',
        darkBg: '#0B1220',      /* Updated to Deep Slate 60% ground */
        cardBg: '#121A2B',      /* Updated to refined surface neutral */
        borderSubtle: '#1E293B',
        whatsapp: '#25D366',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

