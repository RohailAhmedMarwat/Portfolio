// Design tokens: colour, type scale, motion. Motion values are mirrored in src/styles/tokens.js
export default {content:['./index.html','./src/**/*.{js,jsx}'],theme:{extend:{
colors:{ink:'#080C16',coal:'#0E1424',paper:'#121A2C',gold:'#D9B66B',blue:'#5B9CFF',mute:'#9AA3B8'},
fontFamily:{serif:['"Cormorant Garamond"','Georgia','serif'],sans:['Inter','system-ui','sans-serif'],mono:['"JetBrains Mono"','monospace']},
fontSize:{'fluid-xl':'clamp(2.25rem,5vw,4.25rem)','fluid-lg':'clamp(1.75rem,3.2vw,2.75rem)'}}}}
