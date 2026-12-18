import { chooseRivalPair } from './rival.js';
import { evaluatePlay } from './wake.js';
import { powersForDuel, shrines, shrineSeed } from './shrines.js';

export const suits = ['Sun', 'Wave', 'Moon', 'Leaf'];
export const prizes = [2,3,2,4,3,4,5];

export function dealPond(seed, run = null) {
  if (run) seed = shrineSeed(run);
  const dealNumber = seed;
  function randomIndex(n) {
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
    return Math.floor(seed * n / 4294967296);
  }
  const deck = suits.flatMap((_,suit) => Array.from({length:9},(_,i) =>
    ({suit,value:i+1,id:suit*9+i})));
  for (let i=35;i>0;i--) {
    const j = randomIndex(i+1);
    [deck[i],deck[j]] = [deck[j],deck[i]];
  }
  const tides = [randomIndex(4)];
  for (let i=1;i<7;i++) tides.push((tides.at(-1)+1+randomIndex(3))%4);
  const rival = run ? shrines[run.stage] : {name:'Heron'};
  const match = {dealNumber,deck, tides, run, rival, powers:powersForDuel(run),
    hands:[deck.splice(0,5),deck.splice(0,5)],
    points:[0,0], round:0, history:[], lead:1, picks:[[],[]], eddyRound:null};
  match.picks[1] = chooseRivalPair(match, prizes);
  return match;
}

// The player can preview the trade and undo it until the pair is committed.
// Every rival must stand by a pair it has already exposed.
export function canTurnTide(m) {
  return m.round < prizes.length-1 && m.history.length === m.round &&
    (m.eddyRound === null || m.eddyRound === m.round);
}

export function turnTide(m) {
  if (!canTurnTide(m)) return false;
  const i = m.round;
  const current = m.tides[i];
  m.tides[i] = m.tides[i+1];
  m.tides[i+1] = current;
  m.eddyRound = m.eddyRound === null ? i : null;
  m.queued = null;
  return true;
}

export function resolveClash(m) {
  if (m.history.length !== m.round) throw new Error('Prize already awarded');
  if (m.picks[0].length !== 2 || new Set(m.picks[0]).size !== 2 ||
      !m.picks[0].every(c => m.hands[0].includes(c))) {
    throw new Error('Choose two different cards from the current hand');
  }
  if (!m.picks[1].length) m.picks[1] = chooseRivalPair(m, prizes);
  const power = m.picks.map((pair,side) => evaluatePlay(m,side,pair).power);
  const winner = power[0] === power[1] ? m.lead : Number(power[1] > power[0]);
  m.points[winner] += prizes[m.round];
  m.history.push({power,winner,pairs:m.picks});
  return winner;
}

export function refillHands(m) {
  if (m.round >= prizes.length - 1 || m.history.length !== m.round + 1) {
    throw new Error('No completed round to refill');
  }
  m.round++;
  m.lead = 1 - m.lead;
  m.hands = m.hands.map((hand,i) =>
    hand.filter(c => !m.picks[i].includes(c)).concat(m.deck.splice(0,2)));
  m.picks = [m.queued || [],[]];
  m.queued = null;
  if (m.lead) m.picks[1] = chooseRivalPair(m, prizes);
}
