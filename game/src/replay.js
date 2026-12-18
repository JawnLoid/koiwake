import { dealPond, refillHands, resolveClash } from './duel.js';
import { evaluatePlay, orderedPairs } from './wake.js';
import { startShrineRun, chooseNextCharm, canAdvance } from './shrines.js';

// Play every preceding shrine. Changing the deal can mean an early defeat.
export function replayShrineRun(seed, shot) {
  let run = startShrineRun(seed);
  for (;;) {
    const match = dealPond(seed, run);
    for (let round=0;round<7;round++) {
      const choices = orderedPairs(match.hands[0]);
      const power = p => evaluatePlay(match,0,p).power;
      choices.sort((a,b) => power(b)-power(a));
      let pair = choices[0];
      if (match.lead) {
        const target = evaluatePlay(match,1).power;
        pair = choices.filter(p => power(p)>target).at(-1) || choices.at(-1);
      }
      if (run.stage === 3 && shot === 'loss') pair = choices[8];
      match.picks[0] = pair;
      if (run.stage === 3 && shot === 'play' && round === 4) return {match,phase:'pick'};
      resolveClash(match);
      if (round < 6) refillHands(match);
    }
    if (!canAdvance(match)) return {match,phase:'end'};
    run = chooseNextCharm(match, [0,1,seed%2][run.stage]);
  }
}

// Reproduce a deal through normal turns, including the rival's actual replies.
export function replayDeal(shot,seed,mode) {
  if (!['play','win','loss'].includes(shot)) return;
  if (mode === 'shrines') return replayShrineRun(seed,shot);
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
