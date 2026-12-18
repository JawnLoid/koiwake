import { dealPond } from './duel.js';
import { forecastReserve } from './forecast.js';

// Each opening has one solution across both tide orders and all twenty pairs.
export const trials = [
  {seed:97, target:29, hint:'Keep a pair of high twins. End on their first suit.'},
  {seed:34, target:19, hint:'Swap tides and try the 1–9 loop.'},
  {seed:105, target:27, hint:'Spend as little as you can. Keep two cards of the next suit.'},
  {seed:19, target:23, hint:'After swapping tides, a run can win by just one.'},
  {seed:155, target:30, hint:'Stack a run, a shared suit, the tide and a Wake in reserve.'}
];

export function dealTrial(index) {
  const trial = trials[index];
  const match = dealPond(trial.seed);
  match.trial = {...trial, index};
  return match;
}

export function solvedTrial(match) {
  return match.history[0]?.winner === 0 && forecastReserve(match).power >= match.trial.target;
}
