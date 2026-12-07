import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';

// C4 to E5. "after" is the white key a black key sits behind.
const white = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5'];
const black = [
  { note: 'C#4', after: 0 }, { note: 'D#4', after: 1 }, { note: 'F#4', after: 3 }, { note: 'G#4', after: 4 },
  { note: 'A#4', after: 5 }, { note: 'C#5', after: 7 }, { note: 'D#5', after: 8 },
];
const order = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const pitch = (note: string) => {
  const semitone = order.indexOf(note.slice(0, -1)) + (Number(note.slice(-1)) - 4) * 12;
  return 440 * 2 ** ((semitone - 9) / 12);
};

export default function Piano() {
  const audio = useRef<AudioContext | null>(null);
  const [down, setDown] = useState<string | null>(null);

  const play = (note: string) => {
    audio.current ??= new AudioContext();
    const ctx = audio.current;
    void ctx.resume();
    const start = ctx.currentTime;
    // A soft note: the main tone and two quieter overtones, fading out
    [1, 2, 3].forEach((multiple, i) => {
      const tone = ctx.createOscillator();
      const volume = ctx.createGain();
      tone.type = i ? 'sine' : 'triangle';
      tone.frequency.value = pitch(note) * multiple;
      volume.gain.setValueAtTime(0, start);
      volume.gain.linearRampToValueAtTime(0.22 / multiple ** 1.6, start + 0.008);
      volume.gain.exponentialRampToValueAtTime(0.0001, start + 1.4 / multiple);
      tone.connect(volume).connect(ctx.destination);
      tone.start(start);
      tone.stop(start + 1.5);
    });
  };

  const key = (note: string) => ({
    type: 'button' as const,
    'aria-label': note.replace('#', ' sharp ').replace(/(\d)/, ' $1').replace(/\s+/g, ' '),
    'data-down': down === note || undefined,
    onPointerDown: (e: PointerEvent) => { e.preventDefault(); setDown(note); play(note); },
    onPointerUp: () => setDown(null),
    onPointerLeave: () => setDown(null),
    onKeyDown: (e: { key: string; repeat: boolean; preventDefault: () => void }) => {
      if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); setDown(note); play(note); }
    },
    onKeyUp: () => setDown(null),
  });

  return (
    <figure className="piano">
      <div className="keys" role="group" aria-label="Piano keys you can play">
        {white.map(n => <button key={n} {...key(n)} className="white" />)}
        {black.map(b => (
          <button key={b.note} {...key(b.note)} className="black" style={{ left: `${(b.after + 1) * (100 / white.length)}%` }} />
        ))}
      </div>
      <figcaption>Go on, play something.</figcaption>
    </figure>
  );
}
