import { pairPower, prizes } from './duel.js';

export function allPairs(hand) {
  return hand.flatMap((a,i) => hand.slice(i+1).map(b => [a,b]));
}

export function chooseHeronPair({hands,round,tides,points,picks,lead}) {
  const power = pair => pairPower(pair,tides[round]).power;
  const threat = lead ? Math.max(...allPairs(hands[0]).map(power)) : power(picks[0]);
  const pot = prizes[round];
  const remaining = prizes.slice(round+1).reduce((a,b) => a+b,0);
  function forecast(pair) {
    const now = power(pair);
    const wins = now + lead > threat;
    if (!remaining) return now;
    const reserve = hands[1].filter(c => !pair.includes(c));
    const next = Math.max(...allPairs(reserve).map(p => pairPower(p,tides[round+1]).power));
    const mustWin = points[0]+pot > points[1]+remaining;
    const conserve = next * prizes[round+1] * .075 + reserve.reduce((s,c)=>s+c.value,0)*.12;
    // Make an expensive threat when leading, shed weak cards on a lost reply.
    return (wins ? (mustWin ? 100 : pot*1.45) : lead ? now*.21 : 0) + conserve;
  }
  return allPairs(hands[1]).sort((a,b) => forecast(b)-forecast(a))[0];
}
