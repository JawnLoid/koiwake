import { dealPond, refillHands, resolveClash } from './duel.js';
import { evaluatePlay, orderedPairs } from './wake.js';

// Reproduce a deal through normal turns, including the rival's actual replies.
export function replayDeal(shot,seed) {
  if (!['play','win','loss'].includes(shot)) return;
  const match=dealPond(seed);
  for (let i=0;i<7;i++) {
    const power=p=>evaluatePlay(match,0,p).power;
    const choices=orderedPairs(match.hands[0]).sort((a,b)=>power(b)-power(a));
    match.picks[0]=choices[shot==='loss'?6:0];
    if (shot==='play' && i===4) return {match,phase:'pick'};
    resolveClash(match);
    if (i<6) refillHands(match);
  }
  return {match,phase:'end'};
}
