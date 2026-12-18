import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dealPond, resolveClash, refillHands, turnTide, prizes } from '../game/src/duel.js';
import { orderedPairs, scoreOrderedPair as pairPower, incomingWake, evaluatePlay, reversePair } from '../game/src/wake.js';
import { chooseRivalPair } from '../game/src/rival.js';
import { replayDeal } from '../game/src/replay.js';
import { startShrineRun, chooseNextCharm, shrines, offerings, canAdvance } from '../game/src/shrines.js';
import { forecastReserve, queueReserve, showQueuedOrBest } from '../game/src/forecast.js';
import { dealTrial, solvedTrial, trials } from '../game/src/trials.js';

test('all five trials have one solution across card orders and tide swaps', () => {
  assert.equal(trials.length,5);
  trials.forEach((trial,index) => {
    let solutions = 0;
    for (const swap of [false,true]) {
      for (const pair of orderedPairs([0,1,2,3,4])) {
        const m = dealTrial(index);
        if (swap) turnTide(m);
        m.picks[0] = pair.map(slot=>m.hands[0][slot]);
        assert.equal(solvedTrial(m),false);
        resolveClash(m);
        if (solvedTrial(m)) solutions++;
      }
    }
    assert.equal(solutions,1,'Opening '+trial.seed);
  });
});

test('queued reserve uses only kept cards, with the same power after drawing', () => {
  const {match:m} = replayDeal('play',8300,'shrines');
  const best = forecastReserve(m);
  assert.equal(best.power,15);
  m.deck.reverse();
  m.tides[m.round+2] = (m.tides[m.round+2]+1)%4;
  assert.deepEqual(forecastReserve(m),best);
  queueReserve(m);
  assert.deepEqual(m.queued,best.pair);
  queueReserve(m);
  assert.ok(!m.queued);
  queueReserve(m);
  turnTide(m);
  assert.ok(!m.queued);
  turnTide(m);
  queueReserve(m);
  resolveClash(m);
  refillHands(m);
  assert.deepEqual(m.picks[0],best.pair);
  assert.equal(evaluatePlay(m,0).power,best.power);
  assert.ok(!m.queued);
  queueReserve(m);
  resolveClash(m);
  refillHands(m);
  assert.equal(forecastReserve(m),null);
});

test('a surprise Echo changes the estimate without replacing the queued cards', () => {
  for (const [second,estimate,revealed,maximum] of [[1,20,20,24],[3,24,28,28]]) {
    const {match:m} = replayDeal('play',8300,'shrines');
    resolveClash(m);
    refillHands(m);
    m.picks[0] = [m.hands[0][0],m.hands[0][second]];
    queueReserve(m);
    const plan = showQueuedOrBest(m);
    assert.equal(plan.power,estimate);
    resolveClash(m);
    assert.equal(showQueuedOrBest(m).power,revealed);
    assert.equal(forecastReserve(m).power,maximum);
    refillHands(m);
    assert.deepEqual(m.picks[0],plan.pair);
    assert.equal(evaluatePlay(m,0).power,revealed);
  }
});

test('rank, suit and tide bonuses stack independently', () => {
  const koi = (value, suit=1) => ({ value, suit });
  assert.equal(pairPower([koi(1), koi(9)], 1).power, 26);
  assert.equal(pairPower([koi(8), koi(9)], 2).power, 24);
  assert.equal(pairPower([koi(6), koi(6,2)], 1).power, 19);
});

test('an eddy is reversible until commitment, then spent', () => {
  const game = dealPond(337);
  const original = game.tides.slice();
  const exposed = game.picks[1];
  turnTide(game);
  assert.equal(game.tides[0], original[1]);
  assert.equal(game.picks[1], exposed);
  turnTide(game);
  assert.deepEqual(game.tides, original);
  turnTide(game);
  game.picks[0] = game.hands[0].slice(0,2);
  resolveClash(game);
  assert.equal(turnTide(game), false);
  refillHands(game);
  assert.equal(turnTide(game), false);
});

test('the leader takes equal power and cannot claim the same pot twice', () => {
  const game = dealPond(1);
  game.tides[0] = 3;
  const pair = suit => [{value:2,suit}, {value:4,suit}];
  game.hands = [pair(0), pair(1)];
  game.picks = game.hands;
  assert.equal(resolveClash(game), 1);
  assert.throws(() => resolveClash(game));
});

test('all cards stay accounted for across 1000 full duels', () => {
  for (let seed=0; seed<1000; seed++) {
    const game = dealPond(seed);
    for (let round=0; round<7; round++) {
      if (seed % 7 === round) turnTide(game);
      const pairs = orderedPairs(game.hands[0]);
      game.picks[0] = pairs[(seed*7+round)%pairs.length];
      resolveClash(game);
      for (const side of [0,1]) {
        const picked = game.picks[side];
        assert.equal(new Set(picked).size, 2);
        assert.ok(picked.every(card => game.hands[side].includes(card)));
      }
      if (round < 6) refillHands(game);
    }
    const played = game.history.flatMap(turn => turn.pairs.flat());
    const held = game.hands.flatMap((hand,i) => hand.filter(c => !game.picks[i].includes(c)));
    const cards = [...played, ...held, ...game.deck];
    assert.equal(cards.length, 36);
    assert.equal(new Set(cards.map(c => c.id)).size, 36);
    assert.equal(game.points[0]+game.points[1], 23);
  }
});

const shots = JSON.parse(readFileSync(new URL('../shots.json', import.meta.url)));
function captureState(name) {
  const params = shots.map(s => new URLSearchParams(s.query)).find(p => p.get('shot') === name);
  return replayDeal(name, Number(params.get('seed')),params.get('mode'));
}

test('both result captures follow seven legal rounds', () => {
  for (const shot of ['win','loss']) {
    const {match} = captureState(shot);
    assert.equal(match.run.stage,3);
    assert.equal(match.run.results.length,3);
    assert.ok(match.run.results.every(([a,b])=>a>b && a+b===23));
    assert.equal(match.history.length, 7);
    assert.equal(match.points[0] > match.points[1], shot === 'win');
  }
});

test('gates only open after winning and only one charm carries forward', () => {
  const run = startShrineRun(8300);
  const game = dealPond(8300,run);
  assert.equal(canAdvance(game),false);
  assert.throws(()=>chooseNextCharm(game,0));
  assert.deepEqual(game.powers,[null,shrines[0].power]);
  for (let round=0;round<7;round++) {
    const pairs = orderedPairs(game.hands[0]);
    const power = p => evaluatePlay(game,0,p).power;
    pairs.sort((a,b) => power(b)-power(a));
    game.picks[0] = game.lead ?
      pairs.filter(p=>power(p)>evaluatePlay(game,1).power).at(-1) || pairs.at(-1) : pairs[0];
    resolveClash(game);
    if (round<6) refillHands(game);
  }
  assert.ok(canAdvance(game));
  assert.throws(()=>chooseNextCharm(game,2));
  for (const i of [0,1]) {
    const next = chooseNextCharm(game,i);
    const stag = dealPond(8300,next);
    assert.equal(stag.rival.name,'Stag');
    assert.deepEqual(stag.powers,[offerings[0][i],shrines[1].power]);
    assert.equal(stag.eddyRound,null);
    assert.equal(stag.history.length,0);
  }
  assert.deepEqual(run.path,[]);
  assert.ok(!canAdvance(captureState('loss').match));
  assert.ok(!canAdvance(captureState('win').match));
});

test('every shrine power and charm only triggers on its advertised condition', () => {
  const pair = (x,y,s=1)=>[{value:x,suit:0},{value:y,suit:s}];
  const checks = [
    [shrines[0].power,pair(3,5),pair(3,6)],
    [shrines[1].power,pair(1,2,0),pair(1,2)],
    [shrines[2].power,pair(4,6),pair(5,6)],
    [shrines[3].power,pair(1,3),pair(1,3).reverse()],
    [offerings[0][0],pair(4,5),pair(5,4)],
    [offerings[0][1],pair(3,7),pair(3,6)],
    [offerings[1][0],pair(5,6),pair(5,7)],
    [offerings[1][1],pair(1,3),pair(3,1)],
    [offerings[2][0],pair(4,6),pair(4,6).reverse()],
    [offerings[2][1],pair(9,7),pair(7,9)]
  ];
  for (const [power,yes,no] of checks) {
    const bonus = p => pairPower(p,2,3,power,0).power-pairPower(p,2,3).power;
    assert.equal(bonus(yes),power.points,power.name);
    assert.equal(bonus(no),0,power.name);
  }
});

test('the four guardians never inspect future draws or unrevealed tides', () => {
  for(let stage=0;stage<4;stage++) {
    const run = {...startShrineRun(6), stage, path:Array(stage).fill(0)};
    const game = dealPond(6,run);
    const before = chooseRivalPair(game,prizes);
    game.deck = [];
    game.tides = game.tides.slice(0,2);
    assert.deepEqual(chooseRivalPair(game,prizes),before);
  }
});

test('the cover shows a narrow counter that loses when reversed', () => {
  const {match} = captureState('play');
  const opponent = evaluatePlay(match,1).power;
  const first = evaluatePlay(match,0);
  assert.ok(first.power > opponent);
  assert.equal(orderedPairs(match.hands[0]).length,20);
  assert.ok(reversePair(match));
  assert.ok(evaluatePlay(match,0).power < opponent);
  assert.ok(reversePair(match));
  assert.equal(resolveClash(match),0);
  assert.equal(reversePair(match),false);
  refillHands(match);
  assert.equal(incomingWake(match,0), first.nextWake);
});

test('Heron acts without knowing hidden draws or future tides', () => {
  const game = dealPond(715);
  const move = chooseRivalPair(game, prizes);
  game.deck.reverse();
  game.tides = game.tides.slice(0,2);
  assert.deepEqual(chooseRivalPair(game, prizes), move);
});

test('a second card can set up a run and a wake at the same time', () => {
  const pair = [{value:4,suit:0},{value:5,suit:0}];
  assert.equal(pairPower(pair,0,0).power,24);
  assert.equal(pairPower(pair,0,1).power,20);
});
