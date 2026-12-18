// Layered cut-paper scenery for the upper bank of the pond.
function distantRidge(height, scale, color, phase) {
  let path = 'M0 310';
  for (let x=0; x<=1280; x+=5) {
    const t = x + phase;
    const shape = Math.cos(t/66) + .49*Math.sin(t/26) + .13*Math.cos(t/7) + .08*Math.sin(2*t);
    path += 'L' + x + ' ' + Math.round(height + scale * shape);
  }
  return '<path fill="' + color + '" d="' + path + 'V310H0Z"/>';
}

function gate(x,y,size) {
  return `<g transform="translate(${x} ${y}) scale(${size})">
    <path fill="#4c2331" d="M-49 0H-34L-39 126H-56ZM49 0H34L39 126H56Z"/>
    <path fill="#dc4d22" d="M-47 0H-37L-42 100H-53ZM41 0H48L54 100H45Z"/>
    <path fill="#661829" d="M-72 0Q0 18 72 0L64 16Q0 29 -64 16ZM-61 34H61V43H-61Z"/>
    <path fill="#f05720" d="M-66 6Q0 20 66 6L63 12Q0 27 -63 12ZM-61 34H61V38H-61Z"/>
    <path fill="#0a1b2a" d="M-82 -10Q0 9 82 -10L74 3Q0 19 -74 3ZM-9 11H9V42H-9Z"/>
    <path d="M0 15L5 24L0 33L-5 24Z" fill="#ffdc72"/>
    <path d="M-40 46Q0 75 40 46" stroke="#682737" stroke-width="3" fill="none"/>
    <path fill="#fff4b8" d="M-26 55L-23 69L-19 56ZM-3 60L0 75L4 60ZM21 57L25 70L29 54Z"/>
  </g>`;
}

function pagoda() {
  let tiers = '';
  for(let i=0; i<4; i++) {
    tiers += `<g transform="translate(184 ${122+i*37}) scale(${.68+i*.17})">
      <path fill="#431e2a" d="M-43 0H43V52H-43Z"/>
      <path fill="#ff9852" d="M-35 12H35V37H-35Z"/>
      <path fill="#182234" d="M-79 -9Q-63 7 -35 -8L0 -27L35 -8Q63 7 79 -9L58 12H-58Z"/>
      <path d="M-72 1Q0 12 72 1" fill="none" stroke="#ffb040" stroke-width="3"/>
      <path d="M-22 8V34M0 8V34M22 8V34" stroke="#682131" stroke-width="7"/>
    </g>`;
  }
  return '<path fill="#22182d" d="M184 40L190 118H178Z"/>' + tiers;
}

function pineBank() {
  let forest = '';
  for(let i=0;i<156;i++) {
    const x = i*83%1280;
    const h = Math.round(6 + (1+Math.cos(x/74))*13 + (i*23%31));
    forest += `<path d="M${x} 284l-8 0 5 -10 -3 0 5 -9 -2 0 4 -${h} 5 ${h} -2 0 5 9 -3 0 5 10Z"/>`;
  }
  return '<g fill="#102c38">' + forest + '</g>';
}

function floweringBranch() {
  let blossoms = '';
  for (let i=0;i<68;i++) {
    const x = i*71%308;
    const y = Math.round(124 - .52*x + 32*Math.sin(x/31) + 32*Math.sin(3*i));
    const pink = ['#ec5572','#ffad98','#ffe0bb','#af3154'][i%4];
    blossoms += `<g transform="translate(${x} ${y}) rotate(${x}) scale(${.34+i%6*.16})">
      <path fill="${pink}" d="M0 -5Q10 -22 15 -8L5 1Q23 6 10 14L1 6Q-2 24 -12 12L-6 3Q-24 6 -16 -8L-5 -4Q-15 -23 0 -18Z"/>
      <circle r="3" fill="#ffd56b"/></g>`;
  }
  return '<path fill="#23152c" d="M0 174Q48 91 124 74L78 12L91 20L128 55L227 9L277 0L142 77L183 100L110 89Q43 135 0 208Z"/>' + blossoms;
}

export function sunsetShore() {
  let clouds = '', glints = '';
  for (let i=1;i<=40;i++) {
    const x = i*371%1280;
    const y = (i*77)%203;
    clouds += `<path d="M${x} ${y}q100 -7 174 0q-101 6 -174 0" opacity=".32"/>`;
    glints += `<path d="M${x} ${284+i*11%50}l86 1 -75 2Z" opacity=".42"/>`;
  }
  return `<svg class="shore" viewBox="0 0 1280 350" aria-hidden="true">
    <defs>
      <linearGradient id="skyline" x2="0" y2="1">
        <stop stop-color="#263651"/><stop offset=".24" stop-color="#bd5062"/>
        <stop offset=".46" stop-color="#ff9555"/><stop offset=".74" stop-color="#ffe58a"/>
        <stop offset=".805" stop-color="#ffb165"/><stop offset=".81" stop-color="#408584"/>
        <stop offset="1" stop-color="#093c42"/>
      </linearGradient>
      <linearGradient id="shadow" x2="1" y2="0">
        <stop stop-color="#051728"/><stop offset=".14" stop-color="#062632e8"/>
        <stop offset=".29" stop-color="#09273300"/>
      </linearGradient>
    </defs>
    <path d="M0 0H1280V350H0Z" fill="url(#skyline)"/>
    <circle cx="1153" cy="159" r="86" fill="#fff6ab"/>
    <circle cx="1153" cy="159" r="93" fill="none" stroke="#ffd48b" stroke-width="2"/>
    <g fill="#fff6c5">${clouds}</g>
    ${distantRidge(192,29,'#c56356',105)}
    ${distantRidge(216,22,'#6c3a53',241)}
    ${pagoda()}
    ${distantRidge(251,16,'#253349',82)}
    ${pineBank()}
    <path fill="#102c38" d="M0 270Q240 283 542 268T1280 267V283H0Z"/>
    <g fill="#ffda7c">${glints}</g>
    ${gate(1148,126,1.25)}
    <path d="M1054 286H1244L1100 290L1230 295H1064" fill="#ffef90" opacity=".68"/>
    <g class="onBank"><path fill="url(#shadow)" d="M0 0H1280V350H0Z"/></g>
    <g class="blooms">${floweringBranch()}</g>
  </svg>`;
}
