import { redPanda, firebird, tideTurtle, riverDragon, duskBat, nightHare, lilyFrog, jadeMantis } from './menagerie.js';
// The suit prints share a 144 x 144 block below the rank.
function mirrorHalf(paths) {
  return paths + '<g transform="translate(144 0) scale(-1 1)">' + paths + '</g>';
}

export function emberFox() {
  const ear = '<path fill="#f75018" d="M31 67Q13 29 20 12Q47 20 63 44Z"/>' +
    '<path fill="#492133" d="M33 58L24 22L52 44L42 42L45 49Z"/>';
  const face = '<path fill="#fff3cd" stroke="none" d="M72 104L21 76L34 75L22 63Q60 64 72 88Z"/>' +
    '<path fill="#421b2b" stroke="none" d="M32 56Q50 65 58 63L64 75L46 69Z"/>' +
    '<path d="M42 62L57 66L58 70Q48 70 42 62" fill="#ffcf37" stroke-width="1"/>' +
    '<path d="M51 65L53 69M29 75L45 77" stroke-width="2"/>';
  return `<g stroke="#501e31" stroke-width="2.6" stroke-linejoin="round">
    <path fill="#e9441f" d="M46 89Q7 113 44 137H115Q150 86 124 56Q121 80 94 93Z"/>
    <path fill="#fff3cf" d="M116 74Q132 69 120 37Q151 52 131 109L128 90L117 101Z"/>
    <path fill="#fff2bd" d="M50 76L96 74L110 106L97 102L98 123L84 115L70 136L38 99L48 102Z"/>
    ${mirrorHalf(ear)}
    <path fill="#ff6821" d="M72 31Q49 30 23 61L33 61L19 74L39 80L72 106L102 82L126 74L110 60L122 61Q96 31 72 31"/>
    ${mirrorHalf(face)}
    <path fill="#ffefaf" stroke="none" d="M72 36L81 53L72 69L63 53Z"/>
    <path fill="#d2361c" stroke="none" d="M72 43L76 53L72 60L68 53Z"/>
    <path fill="#301933" d="M65 89Q72 86 79 89L72 96Z"/>
    <path fill="#ff681e" d="M98 110C55 116 25 119 8 85Q5 130 60 140L107 136L121 106Z"/>
    <path fill="#ffedc0" d="M7 79Q25 106 52 110L42 117L56 125L35 124L42 134Q4 120 7 79Z"/>
  </g>`;
}

export function moonOwl() {
  const wing = '<path d="M55 67Q43 40 2 14Q-1 41 21 60L5 53Q13 79 37 83L19 82L46 107Z" fill="#392364"/>' +
    '<path d="M5 22L47 64L26 51L47 76L26 67L51 94" stroke="#c093f1" fill="none"/>' +
    '<path d="M70 46Q56 44 37 32L42 51Q26 81 72 93" fill="#f8e9ff" stroke="none"/>' +
    '<path d="M37 43Q61 53 70 65L62 76L45 72Z" fill="#4a2972" stroke="none"/>' +
    '<circle cx="56" cy="64" r="9" fill="#ffbd3f"/><circle cx="57" cy="64" r="5"/>' +
    '<circle cx="59" cy="61" r="2.3" fill="white" stroke="none"/>' +
    '<path d="M32 34L68 55L70 62L46 52Z" fill="#664094"/>';
  let plumage = '';
  for(let i=0;i<3;i++) for(let j=0;j<3-i;j++) {
    plumage += '<path d="M'+(50+i*7+j*15)+' '+(91+i*10)+'l7 4 7 -4 -7 9Z"/>';
  }
  return `<g stroke="#271840" stroke-width="2.5" stroke-linejoin="round">
    <path d="M58 112L45 137H100L86 110Z" fill="#956ac7"/>
    <path d="M72 40Q6 70 56 117L72 127L88 117Q137 72 72 40" fill="#fff3dc"/>
    ${mirrorHalf(wing)}
    <path fill="#ffad39" d="M66 72L72 65L78 72L72 85Z"/>
    <path fill="#fff6ba" stroke="none" d="M76 23A13 13 0 1 0 85 39A11 11 0 0 1 76 23Z"/>
    <g stroke="none" fill="#9b73c2">${plumage}</g>
  </g>`;
}

export function mossStag() {
  const horns = '<path d="M61 62Q54 40 23 33L27 29L18 7L17 23L5 17L17 34L41 44L47 60Z" fill="#ffe196"/>' +
    '<path d="M48 44Q30 30 39 8L41 26L51 19L45 32L56 47Z" fill="#ffecaa"/>' +
    '<path d="M51 58Q20 42 10 49Q23 78 50 73Z" fill="#117668"/>' +
    '<path d="M43 66L19 54L34 68" stroke="none" fill="#c1e886"/>' +
    '<path d="M42 77L58 82L61 90L49 88Z" fill="#181e2a"/>' +
    '<circle cx="54" cy="85" r="2.5" stroke="none" fill="#ffdd79"/>';
  return `<g stroke="#133935" stroke-width="2.4" stroke-linejoin="round">
    <path fill="#13524f" d="M45 75L36 101L46 98L22 140H122L98 98L108 102L99 75Z"/>
    <path fill="#a5d165" stroke="none" d="M42 104L54 112L49 96H95L86 111L100 104L70 146Z"/>
    <path fill="#48a26b" d="M72 44Q38 47 38 78L53 99L60 116L72 121L84 116L91 99L106 78Q106 47 72 44Z"/>
    <path fill="#fff0be" stroke="none" d="M71 65L81 96L98 90L80 116L64 116L46 89L63 96Z"/>
    ${mirrorHalf(horns)}
    <path fill="#143332" d="M62 107Q72 102 82 107L72 115Z"/>
    <path fill="#e4fc77" d="M72 63Q55 41 76 24Q88 48 72 63Z"/>
  </g>`;
}

export function spiritPrint(suit, rank, koi, id) {
  const palettes = [
    ['#ffba4d','#e94123','#941f24'], ['#85f2de','#0b9ac5','#073975'],
    ['#ebb0ef','#8851bf','#2c206a'], ['#c4e859','#32a471','#075451']
  ];
  const [sky, middle, shadow] = palettes[suit];
  const families = [
    [redPanda, firebird, emberFox],
    [koi, tideTurtle, riverDragon],
    [duskBat, nightHare, moonOwl],
    [lilyFrog, jadeMantis, mossStag]
  ];
  const painting = families[suit][Math.floor((rank-1)/3)]();
  const season = (rank-1)%3;
  let stars = '';
  for (let i=0;i<16;i++) {
    const x = (i*41 + rank*19)%144;
    const y = (i*29 + rank*7)%104+17;
    stars += '<path transform="translate('+x+' '+y+')" d="M-3 0L0 6L3 0L0 -6Z"/>';
  }
  const weather = [
    '<path fill="#fff4c3" d="M0 42H35L16 45H0ZM144 24H108L125 27H144ZM144 50H102L138 54H144Z"/>',
    '<g stroke="#fffadc" stroke-width="2" fill="none"><circle cx="72" cy="61" r="57"/><path d="M0 61H144M6 54H138"/></g>',
    '<g fill="#fff1ba" opacity=".65">'+Array.from({length:19},(_,i)=>
      '<path transform="rotate('+i*20+' 72 61)" d="M72 61L67 2L77 2Z"/>').join('')+'</g>'
  ];
  return `<svg class="woodcut" viewBox="0 0 144 144" aria-hidden="true">
    <linearGradient id="${id}" x2="0" y2="1">
      <stop stop-color="${sky}"/><stop offset=".5" stop-color="${middle}"/><stop offset="1" stop-color="${shadow}"/>
    </linearGradient>
    <path d="M0 16Q72 -15 144 16V144H0Z" fill="url(#${id})"/>
    ${weather[season]}
    <circle cx="72" cy="61" r="49" fill="#fff6b5" opacity=".88"/>
    <circle cx="72" cy="61" r="53" fill="none" stroke="#fff9d6"/>
    <path d="M0 96L25 68L46 83L90 62L107 80L131 52L144 65V144H0Z" fill="${shadow}" opacity=".6"/>
    <g fill="#fffbd6">${stars}</g>${painting}
    <path d="M0 104Q26 130 66 120Q98 117 144 92V144H0Z" fill="${shadow}" opacity=".58"/>
    <path d="M0 109Q45 143 144 107V144H0Z" fill="${shadow}" stroke="#ffe49e" stroke-width="2"/>
  </svg>`;
}
