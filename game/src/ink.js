const ink = '#132632';
const palette = [
  ['#c83922','#ff8139','#ffdb8b'],
  ['#006c86','#16bcc0','#a3f6dc'],
  ['#663c91','#b577d3','#f4cdff'],
  ['#307040','#83b532','#e6f69e']
];

export function crest(suit) {
  const paths = [
    '<circle cx="20" cy="20" r="11"/>'+Array.from({length:12},(_,i)=>'<path transform="rotate('+i*30+' 20 20)" d="M17 7L20 0L23 7Z"/>').join(''),
    '<path d="M0 30Q8 30 13 15Q21 -2 35 10L40 18Q32 12 29 18Q23 30 40 28Q29 38 18 31Q11 27 0 30M1 35Q11 30 18 34T38 33Q32 41 18 38T1 35"/>',
    '<path d="M24 1A19 19 0 1 0 39 24A15 15 0 0 1 24 1M30 3Q31 12 40 13Q31 14 30 23Q29 14 20 13Q29 12 30 3"/>',
    '<path d="M7 29Q-4 5 36 2Q39 35 11 32L5 40L1 37L28 10Z"/>'
  ];
  return '<svg viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">'+paths[suit]+'</svg>';
}

let nextPrint = 0;

function suitLandscape(suit) {
  const scenes = [
    '<circle cx="93" cy="58" r="39" fill="#ff6634"/>' +
    '<path d="M38 75H138M49 82H119M22 64H122M95 51H135" stroke="#fff4d9" stroke-width="5"/>',
    '<path fill="#2fbdbe" d="M0 105Q29 125 38 69Q41 39 10 58Q42 7 68 65Q116 110 140 65Q135 163 26 134Z"/>' +
    '<path d="M6 112Q79 151 136 94M0 119Q48 172 126 118" fill="none" stroke="#fff8e2" stroke-width="5"/>',
    '<path fill="#9261bd" d="M103 19A56 56 0 1 0 127 100A46 46 0 0 1 103 19Z"/>' +
    '<path fill="#624383" d="M110 21L114 33L126 37L114 41L110 53L106 41L94 37L106 33ZM22 95L28 111L42 115L28 119L22 135L18 119L3 115L18 111Z"/>',
    '<path fill="#79af36" d="M9 120Q-2 45 124 16Q140 118 9 120Z"/>' +
    '<path d="M5 128L124 16M55 80L49 39M35 98L29 66M73 63L76 27M32 102L95 99M52 83L117 75M75 61L122 52" stroke="#ffffdf" stroke-width="3"/>'
  ];
  return '<g opacity=".46">' + scenes[suit] + '</g>';
}

export function paintedKoi(suit, print=false) {
  const patternId = 'scales' + nextPrint++;
  const [dark,mid,light] = palette[suit];
  const spots = [
    'M28 36Q42 20 47 37T67 40L71 25L23 18Z M69 52Q48 67 67 80T78 105Q101 94 95 65Z M41 112L62 128L39 143Z',
    'M22 36Q45 44 51 27L37 12Z M57 31Q37 66 83 64L89 40Z M55 81Q98 94 65 109L43 93Z M30 129L58 122L55 150Z',
    'M23 28Q26 56 64 36L59 20Z M51 59Q73 45 86 64L105 43L47 28Z M92 83Q53 76 67 104L87 98Z M43 100L56 126L23 140Z',
    'M19 44Q41 16 49 47T84 31L41 6Z M53 73Q99 90 77 108L111 73L79 53Z M55 95Q31 113 74 119L59 101Z'
  ];
  let scales = '';
  for(let y=48;y<132;y+=7) for(let x=26+(y%2)*5;x<106;x+=10)
    scales += 'M'+x+' '+y+'q5 10 10 0';
  const body = 'M25 34C23 22 49 19 66 29C99 49 104 80 77 102Q44 127 59 139C31 128 47 109 55 92C68 65 30 61 25 34Z';
  const fin = '<path d="M0 0Q12 -27 46 -17Q33 -14 35 -8L27 -8Q22 3 0 6Z" fill="'+mid+'"/><path d="M2 2Q18 -11 35 -14M2 1Q16 -15 30 -15M3 3L23 -4" stroke="'+light+'" fill="none" stroke-width="1.5"/>';
  return `<svg viewBox="0 0 140 170" aria-hidden="true" class="fish">
    ${print ? suitLandscape(suit) : ''}
    <g transform="${print && (suit===1 || suit===3) ? 'translate(140 0) scale(-1 1)' : ''}">
    <g fill="none" stroke="${dark}" stroke-width="1.3" opacity=".54">
    <path d="M10 80Q-2 117 31 127M15 87Q7 107 32 120M110 35Q155 91 88 121M114 52Q138 90 86 116"/>
    <circle cx="15" cy="59" r="4"/><circle cx="8" cy="47" r="2"/><circle cx="107" cy="113" r="4"/></g>
    <g stroke="${ink}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
    <path fill="${mid}" d="M48 127Q73 140 110 112L99 130L104 132Q95 144 75 142Q87 145 96 164Q65 160 48 127Z"/>
    <path d="M57 134Q77 142 101 122M61 135L94 133M56 134L85 157" stroke="${light}" fill="none"/>
    <g transform="translate(74 50) rotate(-5)">${fin}</g>
    <g transform="translate(55 60) rotate(128)">${fin}</g>
    <g transform="translate(68 103) rotate(75) scale(.52)">${fin}</g>
    <clipPath id="${patternId}"><path d="${body}"/></clipPath>
    <path d="${body}" fill="${mid}"/>
    <g clip-path="url(#${patternId})" stroke="none">
      <path fill="#fffadc" d="M17 15Q93 60 64 97T76 145H1Z"/>
      <path d="${spots[suit]}" fill="${dark}"/>
      <path d="M29 49L55 45L48 57L58 66L29 58ZM61 78L70 87L54 102ZM77 33L87 54L99 56L92 28ZM43 114L57 131L31 119Z" fill="${ink}"/>
      <path d="${scales}" fill="none" stroke="#fff5c6" opacity=".5" stroke-width="1.2"/>
      <path d="M37 26Q86 26 94 73Q87 35 37 26" fill="${light}"/>
    </g>
    <path d="${body}" fill="none"/>
    <path d="M69 46Q97 57 84 89L82 75L77 79Q81 63 69 46Z" fill="${dark}"/>
    <path d="M74 52L84 67" stroke="${light}"/>
    <path d="M28 33Q8 36 9 27M35 26Q29 16 47 16M46 50Q56 52 61 41" fill="none"/>
    <circle cx="41" cy="38" r="5" fill="#ffda75"/><circle cx="41" cy="38" r="2"/>
    <circle cx="42" cy="36" r="1.5" fill="white" stroke="none"/>
    </g></g></svg>`;
}

export function cardFace(card,name,key='') {
  return `<span class="face" style="--d:${palette[card.suit][0]}"><b>${card.value}</b>${crest(card.suit)}
    ${paintedKoi(card.suit,true)}<strong>${name}</strong>${key ? '<kbd>'+key+'</kbd>' : ''}</span>`;
}

export function heronPortrait() {
  return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#b53827"/>
    <path fill="#ffce72" d="M3 47H97L8 50M5 58H98L10 61"/>
    <path fill="#eee5c8" d="M32 90Q4 61 50 40L42 25Q69 30 66 47Q31 66 82 86Q59 108 32 90"/>
    <path fill="#fffbe0" d="M25 87Q5 59 41 40Q38 19 20 10Q46 15 57 30Q64 15 92 16L61 38Q51 36 30 60Z"/>
    <path fill="#10243a" d="M47 33L84 52L95 65L55 49L31 29Z"/>
    <path fill="#ffa32e" d="M61 42L97 65L61 48Z"/><circle cx="55" cy="39" r="4" fill="#ffd74c"/><circle cx="55" cy="39" r="2"/></svg>`;
}
