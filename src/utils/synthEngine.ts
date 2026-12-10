// Web Audio API Afro House Sound Demo Synthesiser
// Zero external audio asset dependencies — works offline & in every modern browser

export type PadId = 'kick' | 'bass' | 'chord' | 'pluck';

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume();
  }
  return sharedCtx;
}

export function playSynthesisedPad(pad: PadId): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (pad === 'kick') {
    // Deep Afro House Sub Kick (155Hz -> 48Hz pitch sweep + subtle transient click)
    const osc = ctx.createOscillator();
    const clickOsc = ctx.createOscillator();
    const gain = ctx.createGain();
    const clickGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(155, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.085);
    osc.frequency.exponentialRampToValueAtTime(36, now + 0.36);

    gain.gain.setValueAtTime(0.95, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(920, now);
    clickOsc.frequency.exponentialRampToValueAtTime(140, now + 0.02);
    clickGain.gain.setValueAtTime(0.25, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

    osc.connect(gain);
    gain.connect(ctx.destination);
    clickOsc.connect(clickGain);
    clickGain.connect(ctx.destination);

    osc.start(now);
    clickOsc.start(now);
    osc.stop(now + 0.44);
    clickOsc.stop(now + 0.03);
    return;
  }

  if (pad === 'bass') {
    // Warm Afro-Tech Log / Sub Bass (F1 = 43.65Hz + harmonic knock)
    const sub = ctx.createOscillator();
    const body = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    sub.type = 'sine';
    body.type = 'sawtooth';
    sub.frequency.setValueAtTime(87.31, now);
    sub.frequency.exponentialRampToValueAtTime(43.65, now + 0.045);
    body.frequency.setValueAtTime(87.31, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(115, now + 0.35);
    filter.Q.setValueAtTime(3.2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.75, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);

    sub.connect(filter);
    body.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    sub.start(now);
    body.start(now);
    sub.stop(now + 0.55);
    body.stop(now + 0.55);
    return;
  }

  if (pad === 'chord') {
    // Lush Afro House F-minor-9th Warm Synth Chord Stab
    const freqs = [174.61, 207.65, 261.63, 311.13, 392.0]; // F3, Ab3, C4, Eb4, G4
    const filter = ctx.createBiquadFilter();
    const masterGain = ctx.createGain();

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + 0.65);
    filter.Q.setValueAtTime(1.8, now);

    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.linearRampToValueAtTime(0.42, now + 0.025);
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, now);
      osc.detune.setValueAtTime((idx - 2) * 5, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + 0.88);
    });
    return;
  }

  if (pad === 'pluck') {
    // Percussive Marimba / Kalimba Melodic Pluck (C5 + harmonic chime)
    const fundamental = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    const overtoneGain = ctx.createGain();

    fundamental.type = 'triangle';
    fundamental.frequency.setValueAtTime(523.25, now); // C5

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(1567.98, now); // G6 woody harmonic

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(3400, now);
    filter.frequency.exponentialRampToValueAtTime(680, now + 0.28);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.58, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

    overtoneGain.gain.setValueAtTime(0.22, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    fundamental.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    fundamental.start(now);
    overtone.start(now);
    fundamental.stop(now + 0.45);
    overtone.stop(now + 0.12);
  }
}
