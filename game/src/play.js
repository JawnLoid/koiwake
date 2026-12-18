import { dealPond, resolveClash, refillHands } from './duel.js';
import { duelTable, titleScreen, finalScore } from './table.js';
import { drawWaterGarden } from './pond.js';
import { chime } from './sound.js';
import { replayDeal } from './replay.js';

let match, phase='title', audible=true;
const stage=document.querySelector('#stage');
const help=document.querySelector('dialog');
function render() {
  stage.innerHTML=phase==='title'?titleScreen():phase==='end'?finalScore(match):duelTable(match,phase==='score');
  stage.className=phase;
}
function chooseCard(i) {
  if (phase!=='pick') return;
  const pair=match.picks[0], card=match.hands[0][i];
  if (pair.includes(card)) pair.splice(pair.indexOf(card),1);
  else {
    if (pair.length===2) pair.shift();
    pair.push(card);
  }
  if (audible) chime([330+card.value*44]);
  const temp=document.createElement('div');
  temp.innerHTML=duelTable(match,false);
  for(const selector of ['.meter.team0','#play'])
    stage.querySelector(selector).replaceWith(temp.querySelector(selector));
  stage.querySelectorAll('.hand.side0 button').forEach((button,j)=>
    button.setAttribute('aria-pressed',pair.includes(match.hands[0][j])));
}
function advance() {
  if (phase==='pick') {
    if (match.picks[0].length<2) return;
    const winner=resolveClash(match);
    phase='score';
    if (audible) chime(winner?[330,220]:[440,660,880]);
  } else if (phase==='score' && match.round===6) {
    phase='end';
    if (audible) chime(match.points[0]>match.points[1]?[392,494,587,784,988,1175]:[392,330,294,196]);
  } else {
    if (phase==='score') refillHands(match);
    else match=dealPond(crypto.getRandomValues(new Uint32Array(1))[0]);
    phase='pick';
    if (audible) chime([294,392,440]);
  }
  render();
}
stage.onclick=e=>{
  if (e.target.closest('#play')) advance();
  const card=e.target.closest('.side0 .card');
  if (card) chooseCard(+card.dataset.index);
};
document.querySelector('#rules').onclick=()=>help.showModal();
document.querySelector('#close').onclick=()=>help.close();
const sound=document.querySelector('#sound');
sound.onclick=()=>{
  audible=!audible;
  sound.textContent=audible?'♫ On':'♫ Off';
  if (audible) chime([523]);
};
document.addEventListener('keydown',e=>{
  if (e.repeat || help.open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key==='Enter') { e.preventDefault(); advance(); }
  if (e.key==='Escape' && phase==='end') { phase='title'; render(); }
  if (e.key==='?' || e.key==='h') help.showModal();
  if (e.key==='m') sound.click();
  if (/^[1-5]$/.test(e.key)) chooseCard(+e.key-1);
});
function fitTable() {
  document.querySelector('main').style.transform='scale('+Math.min(innerWidth/1280,innerHeight/800)+')';
}
window.onresize=fitTable;
fitTable();
drawWaterGarden();
const query=new URLSearchParams(location.search);
const replay=replayDeal(query.get('shot'),Number(query.get('seed')));
if (replay) ({match,phase}=replay);
render();
