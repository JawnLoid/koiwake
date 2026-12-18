import { suits, prizes, canTurnTide } from './duel.js';
import { incomingWake, evaluatePlay } from './wake.js';
import { crest, cardFace, paintedKoi, heronPortrait } from './ink.js';

function portrait(side,score) {
  return `<aside class="identity side${side}"><div class="avatar">${side?heronPortrait():paintedKoi(1)}</div>
    <h3>${side?'Heron':'You'}</h3><div class="score">${score} <small>PTS</small></div>
    <div class="goal">${score>=12?'Match secured':'12 to win'}</div></aside>`;
}

function openHand(m,side) {
  return '<div class="hand side'+side+'">'+m.hands[side].map((card,i) => {
    const selected = m.picks[side].includes(card);
    const order = m.picks[side].indexOf(card) + 1;
    return `<button class="card" data-id="${card.id}" data-index="${i}" data-order="${order}" aria-pressed="${selected}" ${side?'disabled':''}
      style="--i:${i};--angle:${(i-2)*4*(side?-1:1)}deg;--y:${(i-2)**2*6*(side?-1:1)}px">
      ${cardFace(card,suits[card.suit],side?'':i+1)}</button>`;
  }).join('')+'</div>';
}

function powerMeter(m,side) {
  const pair=m.picks[side];
  const ready=pair.length===2;
  const {power,bonuses}=ready?evaluatePlay(m,side):{power:'–',bonuses:[]};
  const wake = incomingWake(m,side);
  const icon = suit => '<span class="suit'+suit+'">'+crest(suit)+'</span>';
  const chain = (wake === undefined ? '—' : icon(wake)) + ' → ' +
    (ready && m.round < 6 ? icon(pair[1].suit) : '?');
  const label = side ? 'Heron' : 'You';
  const detail = ready ? bonuses.map(([name,n])=>name+' +'+n).join(' · ') || 'Base power' :
    side ? 'Waiting to counter' : 'Pick two cards';
  return `<div class="meter team${side}"><div class="power">${power}</div>
    <div class="math"><h3>${label} ${m.lead===side?'· LEAD':'· COUNTER'}</h3>
    <div class="combo ${bonuses.length>3?'long':''}">${detail}</div>
    <div class="chain">${ready?pair[0].value+' + '+pair[1].value+' base &nbsp; ':''}Wake ${m.round<6?chain:wake===undefined?'—':icon(wake)}</div></div></div>`;
}

function reverseButton(m) {
  const ready = m.picks[0].length === 2;
  const flipped = ready ? evaluatePlay(m,0,[...m.picks[0]].reverse()).power : '';
  return '<button id="reverse" '+(ready?'':'disabled')+'>Reverse · R'+(ready?' → '+flipped:'')+'</button>';
}

export function duelTable(m,resolved) {
  const tide=m.tides[m.round], next=m.tides[m.round+1];
  const result=m.history.at(-1);
  return `<div class="brand">KOIWAKE</div>
    ${portrait(1,m.points[1])}${openHand(m,1)}
    <div class="band">${powerMeter(m,1)}
    <div class="pot"><h3>Round ${m.round+1} / 7</h3><b>${prizes[m.round]} PTS</b>
    <small>${resolved?(result.winner?'HERON WINS':'YOU WIN'):'AT STAKE'}</small></div>
    ${powerMeter(m,0)}</div>
    ${portrait(0,m.points[0])}${openHand(m,0)}
    <div class="tide"><h3>Tide bonus</h3>
      <div class="bonus suit${tide}">${crest(tide)} ${suits[tide]} +2</div>
      <strong>per matching card</strong></div>
    <div class="action">${next==null?'Final tide':`Next &nbsp; <span class="suit${next}">${crest(next)} ${suits[next]}</span> · ${prizes[m.round+1]} pts`}
      ${canTurnTide(m)?'<button id="eddy" title="Eddy swaps the current and next suits once per duel">'+(m.eddyRound===null?'Swap tides':'Undo swap')+' · E</button>':''}
      ${resolved?'':reverseButton(m)}
      <button class="gold" id="play" ${m.picks[0].length!==2?'disabled':''}>${resolved?m.round===6?'Results':'Next tide':'Play pair'}</button>
      <small>ENTER ↵</small>
      ${resolved ? '<div class="hint">'+(result.power[0]===result.power[1]?'Lead breaks the tie':'Margin · '+Math.abs(result.power[0]-result.power[1]))+'</div>' : ''}</div>
      <button class="log" id="journal">Tide log · J</button>`;
}

export function titleScreen() {
  return `<div class="splash">
    <div class="fan">${[3,2,0,1,3].map((suit,i)=>`<div class="card" style="transform:rotate(${(i-2)*17}deg) translateY(-225px)">${cardFace({suit,value:[4,7,9,8,5][i]},suits[suit])}</div>`).join('')}</div>
    <h1>KOIWAKE</h1><h3>✦ &nbsp; Duel of the Tides &nbsp; ✦</h3>
    <button class="gold" id="play">Start duel</button><p>Enter to deal &nbsp; · &nbsp; ? for rules</p></div>`;
}

export function finalScore(m) {
  const won=m.points[0]>m.points[1];
  const champion = won ? 0 : 1;
  const best = m.history.filter(turn => turn.winner === champion)
    .sort((a,b) => b.power[champion] - a.power[champion])[0];
  const trophies = best.pairs[champion].map(card =>
    '<div class="card">' + cardFace(card,suits[card.suit]) + '</div>').join('');
  return `<div class="splash result ${won?'win':'loss'}">
    <div class="trophies" aria-label="Winner’s strongest scoring pair">${trophies}</div>
    <div class="champion">${won?paintedKoi(1):heronPortrait()}</div>
    <h1>${won?'Victory':'Defeat'}</h1>
    <h2>You &nbsp; ${m.points[0]} &nbsp; · &nbsp; ${m.points[1]} &nbsp; Heron</h2>
    <div class="track">${m.history.map(({winner},i)=>`<b class="team${winner}">${prizes[i]}</b>`).join('')}</div>
    <button class="gold" id="play">New duel</button>
    <button id="retry">Retry this deal · D</button><p>Enter for new duel &nbsp; · &nbsp; Esc for title</p>
    <button class="log" id="journal">Tide log · J</button></div>`;
}
