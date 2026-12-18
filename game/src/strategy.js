import { pairPower, suits, prizes } from './duel.js';
import { allPairs } from './heron.js';

export function showCounter(board, match) {
  const panel = board.querySelector('.action');
  const hint = panel.querySelector('.hint') || document.createElement('div');
  hint.className = 'hint';
  const [mine, theirs] = match.picks;
  const power = pair => pairPower(pair, match.tides[match.round]).power;
  if (mine.length < 2) {
    hint.textContent = match.lead ? 'Beat ' + power(theirs) + ' to win' : 'You win ties';
  } else if (match.lead) {
    const difference = power(mine) - power(theirs);
    hint.textContent = difference === 0 ? 'Tie • Heron leads' :
      difference > 0 ? 'Ahead by ' + difference : 'Behind by ' + -difference;
  } else {
    const replies = allPairs(match.hands[1]);
    const threats = replies.filter(reply => power(reply) > power(mine)).length;
    hint.textContent = threats ? threats + ' of 10 can beat you' : 'Unbeatable pair';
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
  intro.textContent = 'Winning power is highlighted. The lead takes ties.';
  book.append(intro);
  const table = document.createElement('table');
  const header = table.insertRow();
  for (const name of ['Tide', 'You', 'Heron', 'Prize']) {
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
        const terms = pair.map(c => c.value + ' ' + suits[c.suit]).join(' + ');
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
