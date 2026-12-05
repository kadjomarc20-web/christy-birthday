import { bell, getEngine, midi, pad } from "./engine";

// Musique d'ambiance générée en direct : une berceuse de boîte à musique sur une nappe douce.
// 4 accords qui tournent (Do maj7 → La m7 → Fa maj7 → Sol), une mélodie qui se promène
// sur les notes de l'accord, jamais tout à fait la même.
const BEAT = 0.62; // secondes par temps (~97 bpm, joué en croches lentes)
const chords = [
  { pad: [48, 55, 64, 71], notes: [72, 76, 79, 83, 84] }, // Do maj7
  { pad: [45, 52, 60, 67], notes: [69, 72, 76, 79, 81] }, // La m7
  { pad: [41, 48, 57, 64], notes: [69, 72, 76, 77, 81] }, // Fa maj7
  { pad: [43, 50, 59, 62], notes: [71, 74, 79, 83, 86] }, // Sol
];
const STEPS_PER_CHORD = 8;

let timer: number | undefined;
let nextTime = 0;
let step = 0;
let last = 2;

function schedule() {
  const { ctx, music } = getEngine();
  while (nextTime < ctx.currentTime + 0.4) {
    const chord = chords[Math.floor(step / STEPS_PER_CHORD) % chords.length];
    const inBar = step % STEPS_PER_CHORD;
    if (inBar === 0) {
      const len = BEAT * STEPS_PER_CHORD;
      chord.pad.forEach((n) => pad(music, midi(n), nextTime, len * 1.15));
      bell(music, midi(chord.pad[0] + 12), nextTime, 3, 0.1);
    }
    // mélodie : petits pas autour de la note précédente, avec des silences
    const play = inBar === 0 || Math.random() < (inBar % 2 ? 0.45 : 0.75);
    if (play) {
      last = Math.max(0, Math.min(chord.notes.length - 1, last + Math.round(Math.random() * 2 - 1) * (Math.random() < 0.3 ? 2 : 1)));
      bell(music, midi(chord.notes[last]), nextTime + (Math.random() - 0.5) * 0.02, 2.4, 0.13);
    }
    nextTime += BEAT;
    step++;
  }
}

export function startAmbient() {
  if (timer !== undefined) return;
  const { ctx } = getEngine();
  nextTime = ctx.currentTime + 0.1;
  step = 0;
  schedule();
  timer = window.setInterval(schedule, 120);
}

export function stopAmbient() {
  clearInterval(timer);
  timer = undefined;
}
