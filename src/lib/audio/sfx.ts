import { bell, getEngine, midi, noiseBurst } from "./engine";

// Petits bruitages, tous synthétisés.
export const sfx = {
  /** Carillon (le cœur s'ouvre, elle accepte, demande envoyée) */
  chime() {
    const { ctx, sfx: out } = getEngine();
    const t = ctx.currentTime;
    [72, 76, 79, 84].forEach((n, i) => bell(out, midi(n), t + i * 0.09, 2.6, 0.16));
  },
  /** Petite note (clic sur le cœur, raison suivante) */
  pop() {
    const { ctx, sfx: out } = getEngine();
    const notes = [79, 81, 84, 86, 88];
    bell(out, midi(notes[Math.floor(Math.random() * notes.length)]), ctx.currentTime, 1.4, 0.15);
  },
  /** Souffle doux (changement de page) */
  whoosh() {
    const { ctx, sfx: out } = getEngine();
    noiseBurst(out, ctx.currentTime, 0.9, { from: 300, to: 2200, q: 0.8, volume: 0.12 });
  },
  /** Froissement de papier (la lettre se plie) */
  paper() {
    const { ctx, sfx: out } = getEngine();
    const t = ctx.currentTime;
    for (let i = 0; i < 5; i++) noiseBurst(out, t + i * 0.07 + Math.random() * 0.03, 0.12, { from: 2500, to: 5000, q: 2, volume: 0.1 });
  },
  /** « Tac » sourd (le sceau se pose) */
  seal() {
    const { ctx, sfx: out } = getEngine();
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.setValueAtTime(160, t);
    o.frequency.exponentialRampToValueAtTime(55, t + 0.2);
    g.gain.setValueAtTime(0.5, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + 0.32);
    noiseBurst(out, t, 0.06, { from: 1200, to: 600, q: 1, volume: 0.15 });
  },
};

export type SfxName = keyof typeof sfx;
