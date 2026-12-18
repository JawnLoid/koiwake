import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dealPond, resolveClash, refillHands, turnTide, prizes } from '../game/src/duel.js';
import { orderedPairs, scoreOrderedPair as pairPower, incomingWake, evaluatePlay, reversePair } from '../game/src/wake.js';
import { chooseHeronPair } from '../game/src/heron.js';
import { replayDeal } from '../game/src/replay.js';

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
  return replayDeal(name, Number(params.get('seed')));
}

test('both result captures follow seven legal rounds', () => {
  for (const shot of ['win','loss']) {
    const {match} = captureState(shot);
    assert.equal(match.history.length, 7);
    assert.equal(match.points[0] > match.points[1], shot === 'win');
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
  const move = chooseHeronPair(game, prizes);
  game.deck.reverse();
  game.tides = game.tides.slice(0,2);
  assert.deepEqual(chooseHeronPair(game, prizes), move);
});

test('a second card can set up a run and a wake at the same time', () => {
  const pair = [{value:4,suit:0},{value:5,suit:0}];
  assert.equal(pairPower(pair,0,0).power,24);
  assert.equal(pairPower(pair,0,1).power,20);
});
