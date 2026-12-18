let context;

// Two damped harmonics over a pitch-bent fundamental give each note a pluck.
function pluck(hz, at) {
  for (const [ratio, peak, length] of [[1,.105,.86],[2.01,.035,.32],[3.98,.012,.16]]) {
    const tone = context.createOscillator();
    const volume = context.createGain();
    tone.frequency.setValueAtTime(hz * ratio * 1.012, at);
    tone.frequency.exponentialRampToValueAtTime(hz * ratio, at + .06);
    volume.gain.setValueAtTime(.0001, at);
    volume.gain.exponentialRampToValueAtTime(peak, at + .008);
    volume.gain.exponentialRampToValueAtTime(.0001, at + length);
    tone.connect(volume).connect(context.destination);
    tone.start(at);
    tone.stop(at + length);
  }
}

export function chime(notes) {
  if (!notes.length || !window.AudioContext) return;
  context ??= new AudioContext();
  const start = context.currentTime;
  notes.forEach((hz,i) => pluck(hz, start + i * .105));
}
