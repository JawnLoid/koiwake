import { evaluatePlay, orderedPairs, scoreOrderedPair } from './wake.js';

// Forecast with the three cards that stay in hand. Neither the deck order
// nor any tide beyond the public two enters the search.
function strongestReserve(hand, pair, tide) {
  const kept = hand.filter(card => !pair.includes(card));
  const powers = orderedPairs(kept).map(next =>
    scoreOrderedPair(next, tide, pair[1].suit).power);
  return Math.max(...powers) * .8 + kept.reduce((sum,c) => sum + c.value, 0) * .2;
}

function options(match, side, pairs) {
  const next = match.tides[match.round + 1];
  return pairs.map(pair => ({
    pair,
    power: evaluatePlay(match, side, pair).power,
    reserve: next === undefined ? 0 : strongestReserve(match.hands[side], pair, next)
  }));
}

function priceExchange(match, heron, player, prizes) {
  const win = heron.power === player.power ? match.lead : heron.power > player.power;
  const pot = prizes[match.round];
  const [you, foe] = match.points;
  const clinch = win ? foe < 12 && foe + pot >= 12 : you < 12 && you + pot >= 12;
  const stake = clinch ? 40 : pot;
  const forecast = Math.tanh((heron.reserve - player.reserve) / 7);
  return (win ? stake : -stake) + forecast * (prizes[match.round + 1] || 0) * .86;
}

export function chooseHeronPair(match, prizes) {
  const leads = match.lead === 1;
  const replies = options(match, 0, leads ? orderedPairs(match.hands[0]) : [match.picks[0]]);
  const choices = options(match, 1, orderedPairs(match.hands[1]));
  let best, bestScore = -Infinity;
  for (const move of choices) {
    const results = replies.map(reply => priceExchange(match, move, reply, prizes));
    const worst = Math.min(...results);
    const mean = results.reduce((a,b) => a+b, 0) / results.length;
    // Force a costly response, but leave a chance to punish a weaker reply.
    const score = .75 * worst + .25 * mean + move.power * .002;
    if (score > bestScore) {
      best = move.pair;
      bestScore = score;
    }
  }
  return best;
}
