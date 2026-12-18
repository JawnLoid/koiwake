// A pair spends its first suit and passes its second suit to the next round.
export function scoreOrderedPair([first, last], tide, wake) {
  const bonuses = [];
  const gap = Math.abs(first.value - last.value);
  if (gap === 0) bonuses.push(['Twins', 5]);
  if (gap === 1) bonuses.push(['Run', 3]);
  if (gap === 8) bonuses.push(['Loop', 8]);
  if (first.suit === last.suit) bonuses.push(['Shoal', 4]);
  const hits = Number(first.suit === tide) + Number(last.suit === tide);
  if (hits) bonuses.push(['Tide', hits * 2]);
  if (first.suit === wake) bonuses.push(['Wake', 4]);
  const base = first.value + last.value;
  const power = bonuses.reduce((sum, [,amount]) => sum + amount, base);
  return {base, bonuses, power, nextWake:last.suit};
}

export function incomingWake(match, side) {
  return match.history[match.round - 1]?.pairs[side][1].suit;
}

export function evaluatePlay(match, side, pair = match.picks[side]) {
  return scoreOrderedPair(pair, match.tides[match.round], incomingWake(match, side));
}

export function orderedPairs(hand) {
  return hand.flatMap(first => hand.filter(last => first !== last).map(last => [first, last]));
}

export function reversePair(match) {
  if (match.picks[0].length !== 2 || match.history.length !== match.round) return false;
  match.picks[0].reverse();
  return true;
}
