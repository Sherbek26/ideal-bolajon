/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FBF5FA',
        ink: '#2B2233',
        mute: '#9A8FA3',
        brand: { DEFAULT: '#E8174A', soft: '#FFE3EA', dark: '#C70F3C' },
        tint: {
          pink: '#FCE4EE', lavender: '#EEE6FD', mint: '#E3F6EC',
          peach: '#FFEFE2', yellow: '#FFF6DA', sky: '#E5F1FF'
        },
        solid: {
          red: '#E8174A', purple: '#8B5CF6', green: '#22B573',
          orange: '#FF8A1F', blue: '#3B82F6', yellow: '#F5B400'
        }
      },
      fontFamily: {
        sans: ['Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
        hand: ['"Patrick Hand"', 'Nunito', 'cursive'],
        comic: ['"Luckiest Guy"', '"Patrick Hand"', 'cursive']
      },
      borderRadius: { card: '26px', icon: '10px' },
      boxShadow: {
        soft: '0 8px 24px rgba(180,120,170,.12)',
        lift: '0 14px 34px rgba(180,120,170,.20)',
        nav: '0 10px 30px rgba(120,70,120,.16)'
      },
      maxWidth: { phone: '390px' }
    }
  },
  plugins: []
};
