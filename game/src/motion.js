const still = matchMedia('(prefers-reduced-motion: reduce)');

export function rememberPositions(board) {
  const positions = new Map();
  for (const card of board.querySelectorAll('.hand .card')) {
    positions.set(card.dataset.id, card.getBoundingClientRect());
  }
  return positions;
}

export function animateDeal(board, previous) {
  if (still.matches) return;
  const zoom = board.getBoundingClientRect().width / board.offsetWidth;
  for (const hand of board.querySelectorAll('.hand')) {
    const direction = hand.classList.contains('side1') ? -1 : 1;
    hand.querySelectorAll('.card').forEach((card, index) => {
      const from = previous.get(card.dataset.id);
      if (from) {
        const to = card.getBoundingClientRect();
        const x = (from.left-to.left)/zoom;
        const y = (from.top-to.top)/zoom;
        card.animate([{translate:x+'px '+y+'px'}, {translate:'0 0'}],
          { duration:340, easing:'cubic-bezier(.2,.8,.25,1.15)' });
        return;
      }
      const x = 360 - 42 * index;
      card.animate([
        { translate: x + 'px ' + direction * 90 + 'px', rotate: 'y 180deg', scale: .75 },
        { translate: '66px 12px', rotate:'y 97deg', scale:1, offset:.46 },
        { translate: '-6px 0', rotate: 'y -9deg', scale:1.035, offset: .79 },
        { translate: '0px 0px', rotate: 'y 0deg', scale:1 }
      ], { duration: 480, delay: 62 * index, fill: 'backwards', easing: 'ease-out' });
    });
  }
}

export function splashPrize(board, winner, lead) {
  const prize = board.querySelector('.pot');
  prize.classList.add('team' + winner);
  if (still.matches) return;
  for (const card of board.querySelectorAll('.side'+winner+' .card[aria-pressed=true]')) {
    const order = Number(card.dataset.order)-1;
    card.animate([
      {scale:1, filter:'brightness(1)'},
      {scale:1.055, filter:'brightness(1.34)', offset:.32},
      {scale:.98, filter:'brightness(1.05)', offset:.73},
      {scale:1, filter:'brightness(1)'}
    ], {duration:480, delay:order*110, easing:'ease-out'});
  }
  if (!lead) {
    for (const reply of board.querySelectorAll('.side1 [aria-pressed=true]')) {
      reply.animate([{translate: '0 -45px'}, {translate: '0 6px'}, {translate: '0 0'}], 290);
    }
  }
  prize.animate([{scale: '.68'}, {scale: '1.14'}, {scale: '1'}], 430);
  const score = board.querySelector('.identity.side' + winner + ' .score');
  score.animate([{color: 'white'}, {scale: '1.3', color: '#ffce60'}, {scale: '1'}], 600);
  for (let i = 0; i < 12; i++) {
    const spark = document.createElement('i');
    spark.className = 'spark';
    board.append(spark);
    const arc = (i - 6) * 12;
    spark.animate([
      { translate: '0 0' },
      { translate: '-215px ' + arc + 'px' },
      { translate: '-516px ' + (winner ? -160 : 220) + 'px', opacity: 0 }
    ], { duration: 470, delay: i * 23, fill: 'both' }).onfinish = () => spark.remove();
  }
}

export function scatterPetals(board, victory) {
  if (still.matches) return;
  for (let i = 0; i < 42; i++) {
    const petal = document.createElement('i');
    petal.className = 'petal';
    petal.style.left = (i % 2 ? 970 : 20) + i * 71 % 290 + 'px';
    petal.style.background = victory ? ['#f5bd57','#ff947e','#fff3bd'][i%3] : '#7cc7e4';
    board.append(petal);
    const drift = Math.cos(i) * 90;
    petal.animate([
      { translate: '0 -50px', rotate: '0deg' },
      { translate: drift + 'px 410px', rotate: '220deg' },
      { translate: '0 850px', rotate: '550deg' }
    ], { duration: 2900 + i * 41, delay: -i * 481, iterations: Infinity });
  }
}
