/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#faf7f2',
          100: '#f5efe4',
          200: '#ede3d2',
          300: '#e4d4bb',
          400: '#d7c2a1',
          500: '#c5a982',
          600: '#ac8d67',
        },
        tactical: {
          900: '#1a2018',
          800: '#252d22',
          700: '#323c2d',
          600: '#434f3c',
          500: '#56644f',
          400: '#6f7e67',
          300: '#8c9c84',
        },
        stamp: {
          red: '#bd3326',
          darkRed: '#8f2117',
        },
        vintageText: {
          dark: '#2c2724',
          muted: '#5c554e',
          light: '#efe7da',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        typewriter: ['"Courier Prime"', '"Courier New"', 'monospace'],
        handwritten: ['"Caveat"', '"Patrick Hand"', 'cursive'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'paper-pattern': "radial-gradient(#d3c6af 1px, transparent 1px)",
      }
    },
  },
  plugins: [],
}
