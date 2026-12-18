// Only one charm can be carried through a gate. Both powers are public.
function gift(name, points, condition, triggers) {
  return {name, points, condition, triggers};
}

export const shrines = [
  {name:'Fox', suit:0, rank:7, style:'Takes the strongest pair now',
    power:gift('Flame', 3, 'Two odd ranks', ([a,b]) => a.value%2 && b.value%2)},
  {name:'Stag', suit:3, rank:8, style:'Saves cards for rich tides',
    power:gift('Grove', 3, 'Same suit', ([a,b]) => a.suit === b.suit)},
  {name:'Owl', suit:2, rank:7, style:'Plans for your tide swap',
    power:gift('Dusk', 5, 'Sum of 10', ([a,b]) => a.value+b.value === 10)},
  {name:'Dragon', suit:1, rank:9, style:'Hunts your weakest reply',
    power:gift('Storm', 4, 'Start on your Wake', ([a], otherWake) => a.suit === otherWake)}
];

export const offerings = [
  [gift('Reed', 3, 'First rank ≤ 4', ([a]) => a.value <= 4),
   gift('Pearl', 3, 'Second rank ≥ 7', ([,b]) => b.value >= 7)],
  [gift('Bloom', 4, 'Sum of 9–11', ([a,b]) => Math.abs(a.value+b.value-10) <= 1),
   gift('Gale', 3, 'Ascending ranks', ([a,b]) => a.value < b.value)],
  [gift('Echo', 4, 'Start on rival Wake', ([a], otherWake) => a.suit === otherWake),
   gift('Frost', 3, 'Descending ranks', ([a,b]) => a.value > b.value)]
];

export function startShrineRun(seed) {
  return {seed, stage:0, path:[], results:[]};
}

export function powersForDuel(run) {
  if (!run) return [null, null];
  const charm = run.stage ? offerings[run.stage-1][run.path.at(-1)] : null;
  return [charm, shrines[run.stage].power];
}

export function canAdvance(match) {
  return !!match.run && match.history.length === 7 && match.points[0] >= 12 &&
    match.run.stage < shrines.length-1;
}

export function chooseNextCharm(match, choice) {
  if (!canAdvance(match) || ![0,1].includes(choice)) throw Error('No such shrine reward');
  const run = match.run;
  return {
    seed:run.seed, stage:run.stage+1, path:[...run.path,choice],
    results:[...run.results, match.points.slice()]
  };
}

export function shrineSeed(run) {
  return (run.seed + Math.imul(run.stage, 0x9e3779b9)) >>> 0;
}
