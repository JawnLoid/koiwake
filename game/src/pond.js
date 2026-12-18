import { sunsetShore } from './shore.js';

export function lotus() {
  let petals = '';
  for (const [count,r,color] of [[9,48,'#cf5460'],[8,39,'#fa938e'],[6,28,'#ffceac']]) {
    for(let i=0;i<count;i++) petals += `<g transform="rotate(${360*i/count+r}) scale(${r/50})">
      <path d="M0 6Q-25 -16 0 -50Q26 -17 0 6" fill="${color}" stroke="#ffddac" stroke-width="1.2"/>
      <path d="M0 2L-2 -33L4 -2" fill="#b23151" opacity=".35"/></g>`;
  }
  return '<g>'+petals+'<circle r="11" fill="#ffae34" stroke="#ffe7a0" stroke-width="4"/></g>';
}

export function drawWaterGarden() {
  let art = '';
  for(const [x,y,r] of [[35,603,109],[1230,202,93],[20,18,36],[1224,733,130],[266,191,74],[975,596,65]]) {
    for(let i=0;i<12;i++) art += `<ellipse cx="${x}" cy="${y}" rx="${r+i*i*1.5}" ry="${(r+i*i*1.5)*.72}" fill="none" stroke="#78dbbe" stroke-width="1.6" opacity=".12"/>`;
  }
  for(let i=0;i<24;i++) art += `<path transform="translate(0 ${i*7})" d="M-80 64C305 58 148 460 639 290S1070 560 1350 470" fill="none" stroke="${i%6?'#218077':'#daae55'}" opacity=".23"/>`;
  for(const [x,y,r,angle] of [[36,700,105,40],[150,771,78,175],[5,543,64,-36],[1261,159,82,100],[1147,113,53,175],[1280,307,64,200],[954,3,41,120],[323,800,47,-125]]) {
    art += `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${r/100})">
    <path d="M0 0L95 -30A100 100 0 1 0 95 30Z" fill="url(#pad)" stroke="#82ad70" stroke-width="2"/>`;
    for(let a=22;a<342;a+=16) art += `<path transform="rotate(${a})" d="M0 0Q60 12 97 0Q55 8 0 0" fill="#b8bc74" opacity=".42"/>`;
    art += '</g>';
  }
  for(const [x,y,r] of [[9,668,.94],[209,746,.68],[1211,155,1.07],[1277,260,.64]]) art += `<g transform="translate(${x} ${y}) scale(${r})">${lotus()}</g>`;
  for(let i=0;i<168;i++) {
    const x=i*537%1280,y=(i*i*171+23*i)%800;
    art += `<path transform="translate(${x} ${y}) rotate(${x}) scale(${.3+i%7*.14})" d="M0 0L3 7L0 11L-2 6Z" fill="${i%3?'#ffdc82':'#ff9181'}" opacity=".75"/>`;
  }
  document.querySelector('#pond').innerHTML = `<svg viewBox="0 0 1280 800"><defs>
    <radialGradient id="pad"><stop stop-color="#366d57"/><stop offset="1" stop-color="#12483f"/></radialGradient>
    </defs>${art}</svg>` + sunsetShore();
}
