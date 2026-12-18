// Companion woodblocks for the low, middle and high ranks of each family.
function reflect(half) {
  return half + '<g transform="translate(144 0) scale(-1 1)">' + half + '</g>';
}

export function riverDragon() {
  const scales = Array.from({length:8}, (_,i) =>
    '<path d="M'+(18+i*10)+' 94q6 11 12 0" stroke="#82e9db" fill="none"/>').join('');
  return `<g stroke="#082849" stroke-width="2.7" stroke-linejoin="round">
    <path fill="#0b5c92" d="M24 137Q-7 98 58 85Q105 71 66 53Q145 48 128 102L139 97L119 124Z"/>
    <path fill="#ffc14a" d="M81 61L107 12L107 32L132 19L105 49L80 70ZM50 53L58 9L65 27L82 20L60 48Z"/>
    <path fill="#04869d" d="M115 112Q128 89 86 96Q31 101 45 129L21 120L8 91L23 94L19 75L55 77Z"/>
    ${scales}
    <path fill="#ffab27" d="M91 41L138 40L113 54L138 64L109 66L128 88L98 78L101 103L65 72Z"/>
    <path fill="#21cecb" d="M48 39L80 33L107 51L91 54L104 76L86 71L83 91L55 83L34 92L12 78L16 62L39 60Z"/>
    <path fill="#fff2c3" d="M16 77L44 71L71 78L81 65Q93 92 46 103L53 90L30 96Z"/>
    <path fill="#0b2746" d="M30 31L69 45L89 36L71 61L50 59Z"/>
    <path fill="#ffd962" d="M46 43L73 50L62 58L53 56Z"/>
    <path d="M60 46L61 56M21 67L29 69M32 83L53 81"/>
    <path d="M25 73C65 66 101 119 133 79M20 75Q-2 59 10 42" fill="none" stroke="#fff0aa" stroke-width="3"/>
  </g>`;
}

export function firebird() {
  const wing = `<path d="M69 81Q28 65 6 14Q-2 47 22 66L6 60L31 90L16 87L55 117Z" fill="#b11f2a"/>
    <path fill="#ff8320" d="M15 40L63 83L58 102L25 70L50 83Z"/>
    <path fill="#ffe591" stroke="none" d="M5 21L57 74L26 50Z"/>`;
  return `<g stroke="#78222b" stroke-width="2.4" stroke-linejoin="round">
    ${reflect(wing)}
    <path fill="#f94014" d="M46 64Q69 38 53 11L76 27L94 10L88 30L110 23Q78 58 95 78L114 96L89 98L113 136L72 122L23 136L56 94Z"/>
    <path fill="#fff3a9" d="M62 73L54 40L79 46L90 74L75 113L58 86L82 91Z"/>
    <path fill="#fb6a18" d="M41 56L49 38L77 39L84 64L61 53Z"/>
    <path fill="#211c33" d="M52 46L76 40L63 52Z"/>
    <circle cx="60" cy="46" r="2.4" fill="white" stroke="none"/>
    <path fill="#ffc82d" d="M45 47L58 54L31 64Z"/>
  </g>`;
}

export function redPanda() {
  const side = `<path d="M18 56Q4 0 54 35Z" fill="#ffe7b9"/>
    <path d="M23 48L20 28L42 35Z" fill="#471931"/>
    <path stroke="none" fill="#ffe1ab" d="M20 68L46 49L63 59L47 65L52 82L29 94L10 81L28 82Z"/>
    <path fill="#522332" d="M36 62L52 67L49 80L39 85L31 73Z"/>
    <circle cx="45" cy="70" r="5"/><circle cx="46" cy="68" r="2.2" fill="#fff8d5" stroke="none"/>`;
  return `<g stroke="#432034" stroke-width="3" stroke-linejoin="round">
    <path fill="#61293a" d="M17 132Q72 12 127 132Z"/>
    <path fill="#ee4b17" d="M72 29Q21 24 11 77L28 96L61 109H86L116 96L133 77Q123 24 72 29"/>
    ${reflect(side)}
    <path fill="#fff2c8" d="M72 77Q41 70 45 95Q72 118 99 95Q103 70 72 77"/>
    <path d="M64 82Q72 77 80 82L72 89Z" fill="#281a29"/>
    <path d="M63 93L72 90L81 93" fill="none"/>
  </g>`;
}

export function tideTurtle() {
  const fin = '<path d="M49 63Q-1 36 4 103L14 90L15 96L44 86Z" fill="#29e8bb"/>';
  return `<g stroke="#103c55" stroke-width="3">
    ${reflect(fin)}
    <path fill="#21577c" d="M27 101L34 56L72 31L110 56L117 101L72 142Z"/>
    <path fill="#14b5a9" stroke="#ffc869" d="M41 92L46 62L72 51L98 62L103 92L72 116Z"/>
    <path d="M72 75L72 111M72 83L43 95M72 83L102 95" stroke="#ffde8a"/>
    <path fill="#64efce" d="M72 18Q40 15 39 44L51 66L72 75L93 66L105 44Q104 15 72 18Z"/>
    ${reflect('<ellipse cx="53" cy="44" rx="7" ry="9"/><circle cx="55" cy="42" r="3" fill="#fff" stroke="none"/>')}
    <path fill="#fff6bf" d="M57 58Q72 47 87 58L72 68Z"/>
    <path fill="#0b786f" stroke="none" d="M72 22L81 34L72 46L63 34Z"/>
  </g>`;
}

export function nightHare() {
  return `<g stroke="#412050" stroke-width="2.6" stroke-linejoin="round">
    <path fill="#f6e8fa" d="M44 82Q-5 2 20 10Q56 17 67 59Q85 3 121 6Q128 27 88 81Z"/>
    <path fill="#d56ca9" stroke="none" d="M50 62L24 21Q46 27 58 57ZM75 63Q92 24 114 15L87 60Z"/>
    <path fill="#c2a4f8" d="M56 86Q140 37 132 114L115 138H34L26 104Z"/>
    <circle fill="#fff9ec" cx="125" cy="82" r="11"/>
    <path fill="#fff6e8" d="M13 91Q39 32 86 59L98 89L79 107L30 108Z"/>
    <path fill="#a488e3" stroke="none" d="M89 66L61 77L69 91L54 107L78 106L96 88Z"/>
    <path fill="#46234d" d="M15 88L25 89L20 95Z"/>
    <ellipse cx="45" cy="80" rx="6" ry="8"/><circle cx="44" cy="77" r="2" fill="white"/>
    <path fill="#ffce4b" d="M60 56L65 63L60 70L55 63Z"/>
  </g>`;
}

export function duskBat() {
  const half = `<path fill="#343364" d="M70 73L38 36L4 21L13 102Q21 73 40 99Q52 80 65 120Z"/>
    <path fill="#aa80db" d="M10 31L54 66L25 59L15 80ZM34 66L61 74L43 85Z"/>
    <path fill="#583279" d="M68 63Q63 28 41 17L45 67Z"/>`;
  return `<g stroke="#301637" stroke-width="2.5">
    ${reflect(half)}
    <path d="M46 61L72 43L98 61L92 94L72 120L52 94Z" fill="#6242aa"/>
    ${reflect('<path fill="#ffce44" d="M48 61L68 70L65 75L55 74Z"/><path fill="#fff" d="M58 81L68 83L64 95Z"/>')}
    <path d="M67 76L77 76L72 81Z" fill="#ff878b"/>
  </g>`;
}

export function lilyFrog() {
  const eyes = `<circle cx="39" cy="50" r="23" fill="#8fdc53"/>
    <circle cx="39" cy="50" r="16" fill="#fff596"/>
    <ellipse cx="42" cy="51" rx="11" ry="12" fill="#132941"/>
    <circle cx="38" cy="45" r="4" fill="#fff" stroke="none"/>`;
  return `<g stroke="#0e483e" stroke-width="3">
    <ellipse cx="72" cy="108" rx="56" ry="36" fill="#5ca844"/>
    <ellipse cx="72" cy="97" rx="35" ry="36" fill="#ffea91"/>
    ${reflect(eyes)}
    <path fill="#8fde44" d="M28 65Q72 44 116 65L129 79Q126 101 72 102Q18 101 15 79Z"/>
    <path fill="#fff0a7" stroke="none" d="M24 79Q72 91 121 79Q73 120 24 79"/>
    <path d="M26 78Q72 92 118 78M62 68L65 71M82 68L79 71" fill="none"/>
    ${reflect('<ellipse cx="32" cy="71" rx="9" ry="5" fill="#ff9868" stroke="none"/>')}
  </g>`;
}

export function jadeMantis() {
  const half = `<path fill="none" d="M69 51Q51 13 18 14"/>
    <path fill="#227462" d="M64 93L21 74L41 120L65 132Z"/>
    <path fill="#a9ed4c" d="M30 102Q-2 64 15 27L31 60L21 57L36 76L23 72L47 109Z"/>
    <path fill="#123d37" d="M41 50L61 63L46 64Z"/>`;
  return `<g stroke="#153f33" stroke-width="3" stroke-linejoin="round">
    <path fill="#398444" d="M72 44L114 120L72 142L30 120Z"/>
    <path fill="#8de743" d="M28 38L72 48L116 38L86 84L72 90L58 84Z"/>
    ${reflect(half)}
    <path fill="#fcf695" d="M72 49L81 65L72 81L63 65Z"/>
  </g>`;
}
