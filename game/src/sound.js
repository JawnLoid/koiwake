let context;
export function chime(notes) {
  if (!notes.length || !window.AudioContext) return;
  context ??= new AudioContext();
  notes.forEach((hz,i)=>{
    const t=context.currentTime+i*.105;
    const tone=context.createOscillator(), volume=context.createGain();
    tone.frequency.value=hz;
    volume.gain.setValueAtTime(.001,t);
    volume.gain.exponentialRampToValueAtTime(.12,t+.012);
    volume.gain.exponentialRampToValueAtTime(.0001,t+.64);
    tone.connect(volume).connect(context.destination);
    tone.start(t);
    tone.stop(t+.66);
  });
}
