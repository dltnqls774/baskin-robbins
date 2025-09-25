/** @type {import('tailwindcss').Config} */
const plugin = require('tailwindcss/plugin');

module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      backgroundImage : {
        'navbar_bg': "url('./assets/images/bg_hero.jpg')",
        'frameImg' : "url('./assets/images/bg_hero_frame.png')",
        'bgImg' : "url('./assets/images/4d1ce623e148c3dd7d158aac8fe8a704.png')",
        'bg_play' : "url('./assets/images/bg_play.jpg')",
        'bg_play_light' : "url('./assets/images/bg_play_light.png')",
      },
      colors:{
        'brand' : '#e01682',
        'pinkTitle' : '#ff5484',
        'subTitle' : '#858585',
        'bottomColor' : 'white',
      },
      fontSize:{
        'mainSize' : '60px',
      },
      padding:{
      },
      fontWeight: {
      },

      
    },
  },
  plugins: [
    plugin(function({ addUtilities }) {
      addUtilities({
        '.no-scrollbar': {
          '-ms-overflow-style': 'none', /* IE and Edge */
          'scrollbar-width': 'none',    /* Firefox */
        },
        '.no-scrollbar::-webkit-scrollbar': {
          display: 'none',              /* Chrome, Safari, Opera */
        },
        '.text-bottomMenu': {
          fontSize: '26px',
          fontWeight: 'bold',
          color: '#FFFFFF33',
          'margin-bottom' : '15px',
        },
        '.text-bottomTop': {
          fontSize: '12px',
          padding: '7px',
          color: 'white',
        },
        '.text-bottomLeft': {
          fontSize: '12px',
          color: '#FFFFFF33',
          'padding-bottom' : '8px',
        },
        '.text-bottomEmail': {
          fontSize: '12px',
          color: '#FFFFFF80',
          'padding-bottom' : '8px',
          margin : '30px 0'
        },
        '.text-subMenu': {
          color: 'white',
          'padding-bottom' : '10px',
        },
        '.logoImg': {
          height : '40px',
        },
      });
    }),
  ],
}




