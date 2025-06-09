/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          teal: '#1AC9A4',
          yellow: '#FEC21E',
          'light-teal': '#E6F8F6',
          'hover-teal': '#6BD9E6',
        },
        neutral: {
          'dark-gray': '#333333',
          'light-gray': '#E0E0E0',
          'soft-gray': '#F2F2F2',
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        'roboto': ['Roboto'],
      },
      fontSize: {
        'question': '18px',
        'option': '16px',
        'button': '16px',
      },
      fontWeight: {
        'question': '600',
        'option': '500',
        'button': '600',
      },
      borderRadius: {
        'custom': '12px',
      },
      spacing: {
        'option-gap': '16px',
      }
    },
  },
  plugins: [],
} 