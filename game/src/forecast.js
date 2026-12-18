import { orderedPairs, scoreOrderedPair } from './wake.js';

// Only the three survivors are available. An unplayed rival cannot supply Echo.
export function forecastReserve(match, played = match.picks[0]) {
  const tide = match.tides[match.round + 1];
  if (played.length !== 2 || tide === undefined) return null;
  const kept = match.hands[0].filter(card => !played.includes(card));
  const enemyWake = match.picks[1][1]?.suit;
  let best = null;
  for (const pair of orderedPairs(kept)) {
    const score = scoreOrderedPair(pair, tide, played[1].suit, match.powers[0], enemyWake);
    if (!best || score.power > best.power) best = {pair, ...score};
  }
  return best;
}

// Once the opponent responds, Echo may change which pair is best. A queued
// pair is the player's choice, so keep showing those two cards until the draw.
export function showQueuedOrBest(match) {
  if (!match.queued) return forecastReserve(match);
  const pair = match.queued;
  const score = scoreOrderedPair(pair, match.tides[match.round+1],
    match.picks[0][1].suit, match.powers[0], match.picks[1][1]?.suit);
  return {pair,...score};
}

export function queueReserve(match) {
  if (match.history.length !== match.round || match.trial) return;
  match.queued = match.queued ? null : forecastReserve(match)?.pair;
}
