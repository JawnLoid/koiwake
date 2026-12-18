import { suits, prizes } from './duel.js';
import { evaluatePlay, orderedPairs } from './wake.js';

export function showCounter(board, match) {
  const panel = board.querySelector('.action');
  const hint = panel.querySelector('.hint') || document.createElement('div');
  hint.className = 'hint';
  const [mine] = match.picks;
  const playerPower = mine.length === 2 ? evaluatePlay(match,0).power : 0;
  const target = match.lead ? evaluatePlay(match,1).power : 0;
  for (const side of [0,1]) {
    const badge = board.querySelector('.identity.side'+side+' .gift');
    if (badge) {
      const active = match.picks[side].length === 2 &&
        evaluatePlay(match,side).bonuses.some(([name]) => name === match.powers[side].name);
      badge.classList.toggle('lit',active);
    }
  }
  if (mine.length < 2) {
    hint.textContent = match.lead ? 'Beat ' + target + ' to win' : 'You win ties';
  } else if (match.lead) {
    const difference = playerPower - target;
    hint.textContent = difference === 0 ? 'Tie • '+match.rival.name+' leads' :
      difference > 0 ? 'Ahead by ' + difference : 'Behind by ' + -difference;
  } else {
    const replies = orderedPairs(match.hands[1]);
    const threats = replies.filter(reply => evaluatePlay(match,1,reply).power > playerPower).length;
    hint.textContent = threats ? threats + ' of 20 can beat you' : 'Unbeatable pair';
  }
  panel.append(hint);
}

export function showTideLog(match) {
  const book = document.createElement('dialog');
  book.className = 'ledger';
  const heading = document.createElement('h2');
  heading.textContent = 'Tide log';
  book.append(heading);
  const intro = document.createElement('p');
  intro.textContent = 'Winning power is highlighted. Match your last suit to start the next pair with +4.';
  book.append(intro);
  const table = document.createElement('table');
  const header = table.insertRow();
  for (const name of ['Tide', 'You', match.rival.name, 'Prize']) {
    const cell = document.createElement('th');
    cell.textContent = name;
    header.append(cell);
  }
  for (const [i, prize] of prizes.entries()) {
    const row = table.insertRow();
    const past = match.history[i];
    const visible = i <= match.round + 1;
    const eddy = match.eddyRound === i ? ' ↻' : '';
    row.insertCell().textContent = (i+1) + ' · ' + (visible ? suits[match.tides[i]] : '?') + eddy;
    for (const side of [0, 1]) {
      const cell = row.insertCell();
      if (past) {
        const pair = past.pairs[side];
        const terms = pair.map(c => c.value + ' ' + suits[c.suit]).join(' → ');
        cell.textContent = past.power[side];
        if (side === past.winner) cell.className = 'team' + side;
        const cards = document.createElement('div');
        cards.textContent = terms;
        cell.append(cards);
      } else {
        cell.textContent = '—';
      }
    }
    row.insertCell().textContent = prize;
  }
  book.append(table);
  const back = document.createElement('button');
  back.className = 'gold';
  back.textContent = 'Back';
  back.onclick = () => book.close();
  book.onclose = () => book.remove();
  book.append(back);
  document.body.append(book);
  book.showModal();
}
