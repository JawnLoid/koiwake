import { dealPond, resolveClash, refillHands, prizes, turnTide } from './duel.js';
import { duelTable, titleScreen, finalScore, gateScreen } from './table.js';
import { startShrineRun, chooseNextCharm, canAdvance } from './shrines.js';
import { drawWaterGarden } from './pond.js';
import { chime } from './sound.js';
import { replayDeal } from './replay.js';
import { animateDeal, rememberPositions, splashPrize, scatterPetals } from './motion.js';
import { showCounter, showTideLog } from './strategy.js';
import { reversePair } from './wake.js';
import { queueReserve } from './forecast.js';
import { dealTrial, solvedTrial, trials } from './trials.js';

const board = document.getElementById('stage');
const manual = document.querySelector('dialog');
const soundButton = document.getElementById('sound');
let soundOn = true;
let phase = 'title';
let match;
let journey;

function newSeed() {
  const seed = new URLSearchParams(location.search).get('deal');
  return seed && /^\d{1,10}$/.test(seed) ? Number(seed) >>> 0 : crypto.getRandomValues(new Uint32Array(1))[0];
}

function enterGate(previous = null) {
  journey = previous ? {...previous.run, stage:previous.run.stage+1} :
    startShrineRun(newSeed());
  phase = 'gate';
  board.className = 'gate';
  board.innerHTML = gateScreen(journey);
  board.dataset.shrine = journey.stage;
  playNotes(330, 440, 494);
}

function challengeGuardian(choice) {
  if (phase !== 'gate') return;
  if (journey.stage) {
    if (choice === undefined) return;
    journey = chooseNextCharm(match,choice);
  }
  match = dealPond(journey.seed, journey);
  revealHands();
  playNotes(330, 494, 660);
}

function playNotes(...notes) {
  if (soundOn) chime(notes);
}

function showTitle() {
  delete board.dataset.shrine;
  phase = 'title';
  board.className = 'title';
  board.innerHTML = titleScreen();
}

function startTrial(index) {
  if (index === trials.length) return showTitle();
  match = dealTrial(index);
  revealHands();
  playNotes(392, 494, 587);
}

function planAhead() {
  if (phase !== 'pick' || match.trial || match.round === 6 || match.picks[0].length !== 2) return;
  queueReserve(match);
  refreshPreview();
  playNotes(match.queued ? 660 : 440);
}

function showResults() {
  phase = 'end';
  board.className = 'end';
  board.innerHTML = finalScore(match);
  const victory = match.points[0] > match.points[1];
  scatterPetals(board, victory);
}

function revealHands() {
  const previous = rememberPositions(board);
  phase = 'pick';
  if (match.run) board.dataset.shrine = match.run.stage;
  else delete board.dataset.shrine;
  board.className = 'pick';
  board.innerHTML = duelTable(match, false);
  animateDeal(board, previous);
  showCounter(board, match);
}

function updateSelection(position) {
  if (phase !== 'pick') return;
  match.queued = null;
  const selected = match.picks[0];
  const card = match.hands[0][position];
  const index = selected.indexOf(card);
  if (index >= 0) {
    selected.splice(index, 1);
    playNotes(250);
  } else {
    if (selected.length === 2) selected.shift();
    selected.push(card);
    playNotes([294,330,392,440,494,587,659,784,880][card.value-1]);
  }
  refreshPreview();
}

function refreshPreview() {
  const selected = match.picks[0];
  const fresh = document.createElement('template');
  fresh.innerHTML = duelTable(match, false);
  board.querySelector('.meter.team0').replaceWith(fresh.content.querySelector('.meter.team0'));
  board.querySelector('#play').disabled = selected.length !== 2;
  board.querySelector('#reverse').replaceWith(fresh.content.querySelector('#reverse'));
  board.querySelector('.forecast').replaceWith(fresh.content.querySelector('.forecast'));
  for (const button of board.querySelectorAll('.hand.side0 .card')) {
    const order = selected.indexOf(match.hands[0][button.dataset.index]) + 1;
    button.dataset.order = order;
    button.setAttribute('aria-pressed', String(order > 0));
  }
  showCounter(board, match);
}

function flipOrder() {
  if (phase !== 'pick' || !reversePair(match)) return;
  match.queued = null;
  refreshPreview();
  playNotes(587, 440);
}

function awardTide() {
  if (match.picks[0].length !== 2) return;
  const winner = resolveClash(match);
  phase = 'score';
  board.className = 'settled';
  board.innerHTML = duelTable(match, true);
  const success = match.trial ? solvedTrial(match) : winner === 0;
  splashPrize(board, success ? 0 : 1, match.lead);
  if (match.trial && success && match.trial.index === trials.length-1) scatterPetals(board,true);
  if (success) playNotes(440, 554, 659, 880);
  else playNotes(349, 294, 220);
}

function previewEddy() {
  if (phase !== 'pick' || !turnTide(match)) return;
  board.innerHTML = duelTable(match, false);
  showCounter(board, match);
  playNotes(523, 659, 784);
}

function advance() {
  if (phase === 'gate') return challengeGuardian();
  if (phase === 'end' && match.run) {
    if (canAdvance(match)) return enterGate(match);
    if (match.points[0] < 12) return retryDeal();
    return enterGate();
  }
  if (phase === 'pick') {
    awardTide();
    return;
  }
  if (phase === 'score') {
    if (match.trial) return startTrial(match.trial.index + Number(solvedTrial(match)));
    if (match.history.length === prizes.length) {
      showResults();
      if (match.points[0] > match.points[1]) playNotes(392, 494, 587, 784, 988, 1175);
      else playNotes(392, 330, 294, 196);
      return;
    }
    refillHands(match);
  } else {
    match = dealPond(newSeed());
  }
  revealHands();
  playNotes(294, 392, 440);
}

function toggleSound() {
  soundOn = !soundOn;
  soundButton.textContent = soundOn ? '♫ On' : '♫ Off';
  soundButton.setAttribute('aria-pressed', String(soundOn));
  playNotes(523);
}

function retryDeal() {
  if (phase !== 'end') return;
  match = dealPond(match.dealNumber, match.run);
  revealHands();
  playNotes(392, 494, 587);
}

function reshuffleShrine() {
  if (phase !== 'end' || !match.run || match.points[0] >= 12) return;
  const seed = crypto.getRandomValues(new Uint32Array(1))[0];
  match = dealPond(seed, {...match.run, seed});
  revealHands();
  playNotes(330, 392, 587);
}

function inspectRounds() {
  if (phase !== 'title' && phase !== 'gate') showTideLog(match);
}

board.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  if (button.id === 'play') advance();
  if (button.id === 'journal') inspectRounds();
  if (button.id === 'eddy') previewEddy();
  if (button.id === 'reverse') flipOrder();
  if (button.id === 'retry') retryDeal();
  if (button.id === 'reshuffle') reshuffleShrine();
  if (button.id === 'home') showTitle();
  if (button.id === 'run') enterGate();
  if (button.id === 'trials') startTrial(0);
  if (button.id === 'queue') planAhead();
  if (button.id === 'challenge') challengeGuardian();
  if (button.hasAttribute('data-charm')) challengeGuardian(Number(button.dataset.charm));
  if (button.matches('.side0 .card')) updateSelection(Number(button.dataset.index));
});
document.getElementById('rules').onclick = () => manual.showModal();
document.getElementById('close').onclick = () => manual.close();
soundButton.onclick = toggleSound;

document.addEventListener('keydown', event => {
  if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
  if (document.querySelector('dialog[open]')) return;
  const key = event.key.toLowerCase();
  if (key === 's' && phase === 'title') {
    enterGate();
  } else if (key === 't' && phase === 'title') {
    startTrial(0);
  } else if (key === 'f') {
    planAhead();
  } else if (phase === 'gate' && journey.stage && ['1','2'].includes(key)) {
    challengeGuardian(Number(key)-1);
  } else if (key === 'enter') {
    event.preventDefault();
    advance();
  } else if (key >= '1' && key <= '5' && key.length === 1) {
    updateSelection(Number(key) - 1);
  } else if (key === 'escape' && (['gate','end'].includes(phase) || match?.trial)) {
    showTitle();
  } else if (key === 'h' || key === '?') {
    manual.showModal();
  } else if (key === 'm') {
    toggleSound();
  } else if (key === 'j') {
    inspectRounds();
  } else if (key === 'e') {
    previewEddy();
  } else if (key === 'r') {
    flipOrder();
  } else if (key === 'd') {
    retryDeal();
  } else if (key === 'n') {
    reshuffleShrine();
  }
});

function fitWindow() {
  const scale = Math.min(innerWidth / 1280, innerHeight / 800);
  document.querySelector('main').style.transform = 'scale(' + scale + ')';
}

window.addEventListener('resize', fitWindow);
fitWindow();
drawWaterGarden();
const params = new URLSearchParams(location.search);
const replay = replayDeal(params.get('shot'), Number(params.get('seed')),params.get('mode'));
if (replay) {
  match = replay.match;
  if (replay.phase === 'pick') revealHands();
  else showResults();
} else {
  showTitle();
}
