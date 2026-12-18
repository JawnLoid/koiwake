import { suits, prizes, canTurnTide } from './duel.js';
import { incomingWake, evaluatePlay } from './wake.js';
import { crest, cardFace, paintedKoi, rivalPortrait } from './ink.js';
import { shrines, offerings, canAdvance } from './shrines.js';
import { showQueuedOrBest } from './forecast.js';
import { solvedTrial, trials } from './trials.js';

function portrait(m, side) {
  const score = m.points[side];
  const power = m.powers[side];
  const label = power ? `<div class="gift"><b>${power.name} +${power.points}</b><span>${power.condition}</span></div>` : '';
  const task = side ? 'Beat my pair' : 'Keep ≥ '+m.trial?.target;
  return `<aside class="identity side${side} ${m.run?'campaign':''}">
    <div class="avatar">${side?rivalPortrait(m.rival):paintedKoi(1)}</div>
    <h3>${side?m.rival.name:'You'}</h3><div class="score">${m.trial?'<span>'+task+'</span>':score+'<small> / 12 PTS</small>'}</div>
    ${label || (score>=12?'<div class="goal">Secured</div>':'')}</aside>`;
}

function rivalLead(hand, pair) {
  if (pair.length !== 2) return '';
  const [start,end] = pair.map(card => 78 + hand.indexOf(card)*157);
  const mid = (start + end)/2;
  const direction = Math.sign(end-start);
  const line = 'M'+start+' 83 Q'+start+' 18 '+mid+' 18 T'+end+' 83';
  return `<svg class="wakePath" viewBox="0 0 784 86" aria-hidden="true" fill="none">
    <path d="${line}" stroke="#8b3a29" stroke-width="7"/>
    <path d="${line}" stroke="#ffab78" stroke-width="4"/>
    <path class="current" d="${line}" stroke="#fff2ac" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(${mid} 18) scale(${direction} 1)" fill="#ffdb82" stroke="#713421" stroke-width="2">
      <path d="M-19 -10L5 0L-19 10L-13 0ZM1 -10L25 0L1 10L7 0Z"/></g>
  </svg>`;
}

function openHand(m,side) {
  const trail = side ? rivalLead(m.hands[side],m.picks[side]) : '';
  return '<div class="hand side'+side+'">'+trail+m.hands[side].map((card,i) => {
    const selected = m.picks[side].includes(card);
    const order = m.picks[side].indexOf(card) + 1;
    return `<button class="card" data-id="${card.id}" data-index="${i}" data-order="${order}" aria-pressed="${selected}" ${side?'disabled':''}
      style="--i:${i};--angle:${(i-2)*4*(side?-1:1)}deg;--y:${(i-2)**2*(side?-6:2)}px">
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
  const label = side ? m.rival.name : 'You';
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

function reserveRibbon(m, resolved) {
  const best = showQueuedOrBest(m);
  const mini = c => '<b class="suit'+c.suit+'">'+c.value+crest(c.suit)+'</b>';
  let content = 'Pick two cards to see your strongest pair for next tide';
  if (m.round === 6) content = 'Final tide  ·  No cards carry over';
  else if (m.trial && resolved) {
    content = solvedTrial(m) ? '✦  Solved  ·  '+best.power+' in reserve  ·  '+best.bonuses.map(b=>b[0]).join(' + ') : m.trial.hint;
  } else if (best) {
    const cards = best.pair.map(mini).join(' → ');
    const action = m.trial ? 'Goal ≥ '+m.trial.target :
      resolved ? (m.queued?'Queued':'') : '<button id="queue" aria-pressed="'+!!m.queued+'">'+(m.queued?'Unqueue':'Queue')+' · F</button>';
    content = `<span>Next tide</span> ${cards} <strong>= ${best.power} power</strong> ${action}`;
  } else if (m.trial) content = 'Win this tide and leave at least '+m.trial.target+' power in reserve';
  return '<div class="forecast" aria-live="polite">'+content+'</div>';
}

export function duelTable(m,resolved) {
  const tide=m.tides[m.round], next=m.tides[m.round+1];
  const result=m.history.at(-1);
  const trial = m.trial;
  const cleared = trial && resolved && solvedTrial(m);
  const complete = cleared && trial.index === trials.length-1;
  const title = trial ? 'Trial '+(trial.index+1)+' / '+trials.length : m.run?'Shrine '+(m.run.stage+1)+' / 4':'KOIWAKE';
  const nextAction = trial ? complete?'Title':cleared?'Next trial':'Retry trial' : m.round===6?'Results':'Next tide';
  const verdict = trial ? complete?'All cleared':cleared?'Solved':result?.winner?'Outplayed':'Short reserve' : result?.winner?m.rival.name+' wins':'You win';
  return `<div class="brand ${m.run||trial?'chapter':''}">${title}</div>
    ${portrait(m,1)}${openHand(m,1)}
    <div class="band">${powerMeter(m,1)}
    <div class="pot"><h3>${trial?'Reserve':'Round '+(m.round+1)+' / 7'}</h3><b>${trial?'≥ '+trial.target:prizes[m.round]+' PTS'}</b>
    <small>${resolved?verdict:trial?'AND WIN':'AT STAKE'}</small></div>
    ${powerMeter(m,0)}</div>
    ${portrait(m,0)}${openHand(m,0)}
    <div class="tide"><h3>Tide bonus</h3>
      <div class="bonus suit${tide}">${crest(tide)} ${suits[tide]} +2</div>
      <strong>per matching card</strong></div>
    <div class="action">${next==null?'Final tide':`Next &nbsp; <span class="suit${next}">${crest(next)} ${suits[next]}</span> · ${prizes[m.round+1]} pts`}
      ${canTurnTide(m)?'<button id="eddy" title="Eddy swaps the current and next suits once per duel">'+(m.eddyRound===null?'Swap tides':'Undo swap')+' · E</button>':''}
      ${resolved?'':reverseButton(m)}
      <button class="gold" id="play" ${m.picks[0].length!==2?'disabled':''}>${resolved?nextAction:'Play pair'}</button>
      <small>ENTER ↵</small>
      ${resolved ? '<div class="hint">'+(result.power[0]===result.power[1]?'Lead breaks the tie':'Margin · '+Math.abs(result.power[0]-result.power[1]))+'</div>' : ''}</div>
      ${reserveRibbon(m,resolved)}
      ${trial?'<button class="log" id="home">Leave · Esc</button>':'<button class="log" id="journal">Tide log · J</button>'}`;
}

export function titleScreen() {
  return `<div class="splash">
    <div class="fan">${[3,2,0,1,3].map((suit,i)=>`<div class="card" style="transform:rotate(${(i-2)*17}deg) translateY(-225px)">${cardFace({suit,value:[2,7,9,8,8][i]},suits[suit])}</div>`).join('')}</div>
    <h1>KOIWAKE</h1><h3>✦ &nbsp; Duel of the Tides &nbsp; ✦</h3>
    <div class="modes">
      <button class="gold" id="play">Quick Duel<small>Enter · vs Heron</small></button>
      <button class="gold" id="run">Shrine Run<small>S · 4 rivals</small></button>
      <button class="gold" id="trials">Tide Trials<small>T · 5 puzzles</small></button>
    </div><p>Pick a pair. Chain its suits. Win the tide.</p></div>`;
}

export function gateScreen(run) {
  const rival = shrines[run.stage];
  const road = shrines.map((guardian, i) =>
    `<div class="checkpoint ${i===run.stage?'here':''}"><div class="avatar">${rivalPortrait(guardian)}</div>
    <h3>${guardian.name}</h3><span>${i<run.stage?'Cleared':i===run.stage?'Next duel':'Gate '+(i+1)}</span></div>`).join('');
  const next = offerings[run.stage-1];
  const options = next ? next.map((gift,i) =>
    `<button data-charm="${i}"><b>${i+1} · ${gift.name} +${gift.points}</b>${gift.condition}</button>`).join('') : '';
  return `<div class="splash route"><h1>Shrine Run</h1><div class="road">${road}</div>
    <h2>${rival.name} · ${rival.power.name} +${rival.power.points}</h2>
    <p>${rival.power.condition.replace('your Wake','the player’s Wake')} &nbsp; · &nbsp; ${rival.style}</p>
    ${next?`<h3>Choose a charm for this duel</h3><div class="offerings">${options}</div>`:
      '<button id="challenge" class="gold">Face Fox ↵</button>'}
    <button id="home">Return to title · Esc</button></div>`;
}

function shrineMedals(m) {
  if (!m.run) return '';
  const record = [...m.run.results,m.points];
  return '<div class="medals">'+record.map(([you,them],i) =>
    `<div class="seal ${you>them?'earned':'missed'}">
      <div class="avatar">${rivalPortrait(shrines[i])}</div>
      <b>${shrines[i].name}</b> · ${you}–${them}
    </div>`).join('')+'</div>';
}

export function finalScore(m) {
  const won=m.points[0]>m.points[1];
  const champion = won ? 0 : 1;
  const best = m.history.filter(turn => turn.winner === champion)
    .sort((a,b) => b.power[champion] - a.power[champion])[0];
  const trophies = best.pairs[champion].map(card =>
    '<div class="card">' + cardFace(card,suits[card.suit]) + '</div>').join('');
  const advances = canAdvance(m);
  const caption = m.run ? (won && !advances ? 'All four shrines cleared' : 'Shrine '+(m.run.stage+1)+' of 4') : '';
  return `<div class="splash result ${won?'win':'loss'}">
    ${shrineMedals(m)}
    <div class="trophies" aria-label="Winner’s strongest scoring pair">${trophies}</div>
    <div class="champion">${won?paintedKoi(1):rivalPortrait(m.rival)}</div>
    <h1>${won?'Victory':'Defeat'}</h1>
    <h2>You &nbsp; ${m.points[0]} &nbsp; · &nbsp; ${m.points[1]} &nbsp; ${m.rival.name}</h2>
    ${caption?'<h3 class="progress">'+caption+'</h3>':''}
    <div class="track">${m.history.map(({winner},i)=>`<b class="team${winner}">${prizes[i]}</b>`).join('')}</div>
    <button class="gold" id="play">${advances?'Next shrine':m.run?(won?'New run':'Retry shrine'):'New duel'}</button>
    ${m.run&&!won?'<button id="reshuffle">New deal · N</button><button id="home">Return to title · Esc</button>':'<button id="retry">Retry this deal · D</button><p>Enter to continue &nbsp; · &nbsp; Esc for title</p>'}
    <button class="log" id="journal">Tide log · J</button></div>`;
}
