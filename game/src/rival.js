import { evaluatePlay, orderedPairs, scoreOrderedPair } from './wake.js';

// Forecast with the three cards that stay in hand. Neither the deck order
// nor any tide beyond the public two enters the search.
function strongestReserve(hand, pair, tide, gift, otherWake) {
  const kept = hand.filter(card => !pair.includes(card));
  const powers = orderedPairs(kept).map(next =>
    scoreOrderedPair(next, tide, pair[1].suit, gift, otherWake).power);
  return Math.max(...powers) * .8 + kept.reduce((sum,c) => sum + c.value, 0) * .2;
}

function options(match, side, pairs) {
  const next = match.tides[match.round + 1];
  return pairs.map(pair => {
    const cache = new Map();
    return {
      pair,
      power: evaluatePlay(match, side, pair).power,
      swapped: evaluatePlay(match, side, pair, next).power,
      reserve(other, swap) {
        if (next === undefined) return 0;
        const otherWake = other.pair[1].suit;
        const key = otherWake + (swap ? 4 : 0);
        if (!cache.has(key)) {
          cache.set(key, strongestReserve(match.hands[side], pair,
            swap ? match.tides[match.round] : next, match.powers[side], otherWake));
        }
        return cache.get(key);
      }
    };
  });
}

function priceExchange(match, heron, player, prizes, swap=false) {
  const field = swap ? 'swapped' : 'power';
  const win = heron[field] === player[field] ? match.lead : heron[field] > player[field];
  const pot = prizes[match.round];
  const [you, foe] = match.points;
  const clinch = win ? foe < 12 && foe + pot >= 12 : you < 12 && you + pot >= 12;
  const stake = clinch ? 40 : pot;
  const forecast = Math.tanh((heron.reserve(player,swap) - player.reserve(heron,swap)) / 7);
  const patience = match.rival.name === 'Stag' ? 1.15 : .86;
  return (win ? stake : -stake) + forecast * (prizes[match.round + 1] || 0) * patience;
}

function anticipateTideSwap(match, move, reply, prizes) {
  const normal = priceExchange(match, move, reply, prizes);
  if (!match.lead || match.eddyRound !== null || match.round === 6 ||
      !['Owl','Dragon'].includes(match.rival.name)) return normal;
  const eddy = priceExchange(match, move, reply, prizes, true);
  return Math.min(normal, eddy + .6);
}

export function chooseRivalPair(match, prizes) {
  const leads = match.lead === 1;
  const replies = options(match, 0, leads ? orderedPairs(match.hands[0]) : [match.picks[0]]);
  const choices = options(match, 1, orderedPairs(match.hands[1]));
  if (match.rival.name === 'Fox') return choices.sort((a,b)=>b.power-a.power)[0].pair;
  let best, bestScore = -Infinity;
  for (const move of choices) {
    const results = replies.map(reply => anticipateTideSwap(match, move, reply, prizes));
    const worst = Math.min(...results);
    const mean = results.reduce((a,b) => a+b, 0) / results.length;
    // Force a costly response, but leave a chance to punish a weaker reply.
    const caution = match.rival.name === 'Dragon' ? .96 : .75;
    const score = caution * worst + (1-caution) * mean + move.power * .002;
    if (score > bestScore) {
      best = move.pair;
      bestScore = score;
    }
  }
  return best;
}
