/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E5A4C',
        secondary: '#D4A574',
        accent: '#C77D3A',
        background: '#FAF7F2',
        surface: '#F0EBE3',
        text: '#2C2C2C',
        'text-muted': '#6B6B6B',
        border: '#E0D7C6',
        success: '#2D7A5F',
      },
      fontFamily: {
        'urdu-nastaliq': ['Noto Nastaliq Urdu', 'Cormorant Garamond', 'serif'],
        'urdu-naskh': ['Noto Naskh Arabic', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 10px 30px rgba(30, 90, 76, 0.08)',
        'card-hover': '0 20px 40px rgba(30, 90, 76, 0.12)',
      },
    },
  },
  plugins: [],
}
