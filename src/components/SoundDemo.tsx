import { useEffect, useRef, useState } from 'react';

type SoundName = 'Kick' | 'Bass' | 'Chord' | 'Pluck';
type AudioWindow = Window & { webkitAudioContext?: typeof AudioContext };

const SOUND_NAMES: SoundName[] = ['Kick', 'Bass', 'Chord', 'Pluck'];

export function SoundDemo() {
  const audioRef = useRef<AudioContext | null>(null);
  const activeTimerRef = useRef<number | null>(null);
  const [activePad, setActivePad] = useState<SoundName | null>(null);
  const [audioStatus, setAudioStatus] = useState('');

  useEffect(() => () => {
    if (activeTimerRef.current !== null) window.clearTimeout(activeTimerRef.current);
    void audioRef.current?.close();
  }, []);

  function play(name: SoundName) {
    try {
      const AudioContextConstructor =
        window.AudioContext || (window as AudioWindow).webkitAudioContext;

      if (!AudioContextConstructor) {
        setAudioStatus('Your browser does not support the audio preview.');
        return;
      }

      const context = audioRef.current ?? (audioRef.current = new AudioContextConstructor());
      if (context.state === 'suspended') void context.resume();

      const now = context.currentTime;
      const tone = (
        startFrequency: number,
        endFrequency: number,
        duration: number,
        wave: OscillatorType,
        level: number,
      ) => {
        const oscillator = context.createOscillator();
        const envelope = context.createGain();

        oscillator.type = wave;
        oscillator.frequency.setValueAtTime(startFrequency, now);
        if (startFrequency !== endFrequency) {
          oscillator.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
        }

        envelope.gain.setValueAtTime(0.0001, now);
        envelope.gain.exponentialRampToValueAtTime(level, now + 0.014);
        envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        oscillator.connect(envelope);
        envelope.connect(context.destination);
        oscillator.start(now);
        oscillator.stop(now + duration + 0.03);
      };

      switch (name) {
        case 'Kick':
          tone(150, 42, 0.32, 'sine', 0.32);
          break;
        case 'Bass':
          tone(110, 55, 0.5, 'triangle', 0.2);
          break;
        case 'Chord':
          // A real C-major triad: C4, E4 and G4.
          [261.63, 329.63, 392].forEach((frequency) => {
            tone(frequency, frequency, 0.72, 'sine', 0.075);
          });
          break;
        case 'Pluck':
          tone(587.33, 392, 0.28, 'triangle', 0.18);
          break;
      }

      setActivePad(name);
      setAudioStatus(name === 'Chord' ? 'Playing a C major chord.' : `Playing ${name.toLowerCase()} sound.`);
      if (activeTimerRef.current !== null) window.clearTimeout(activeTimerRef.current);
      activeTimerRef.current = window.setTimeout(() => setActivePad(null), 420);
    } catch {
      setAudioStatus('Audio preview is unavailable in this browser. Please try a current version of Chrome, Edge or Safari.');
    }
  }

  return (
    <div className="lc-pads" aria-label="Interactive sound demonstration">
      <p className="lc-kicker">SOUND DEMO · TAP TO LISTEN</p>
      <div>
        {SOUND_NAMES.map((name, index) => (
          <button
            key={name}
            type="button"
            aria-label={`Play ${name.toLowerCase()} ${name === 'Chord' ? 'chord' : 'sound'}`}
            aria-pressed={activePad === name}
            className={activePad === name ? 'is-playing' : ''}
            onClick={() => play(name)}
          >
            <span className={`lc-pad-dot lc-pad-${index}`} aria-hidden="true" />
            <strong>{name}</strong>
            <span>{name === 'Chord' ? 'C major triad ↗' : 'Synthesised tone ↗'}</span>
          </button>
        ))}
      </div>
      <p className="lc-small">A small browser audio demonstration, not the full DAW simulator.</p>
      <p className="lc-small" role="status" aria-live="polite">{audioStatus}</p>
    </div>
  );
}
