// Moteur audio (Web Audio API) : tout le son du site est synthétisé, aucun fichier à télécharger.
// Une seule chaîne : voix → (musique | effets) → réverbération + sortie générale.
type Engine = { ctx: AudioContext; master: GainNode; music: GainNode; sfx: GainNode; noise: AudioBuffer };
let engine: Engine | null = null;

/** Réverbération : bruit qui s'éteint doucement (salle « feutrée ») */
function impulse(ctx: AudioContext, seconds: number, decay: number) {
  const len = ctx.sampleRate * seconds;
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** decay;
  }
  return buf;
}

export function getEngine(): Engine {
  if (engine) return engine;
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const reverb = ctx.createConvolver();
  reverb.buffer = impulse(ctx, 3.2, 2.6);
  const wet = ctx.createGain();
  wet.gain.value = 0.45;
  reverb.connect(wet).connect(master);

  const music = ctx.createGain();
  music.gain.value = 0.55;
  music.connect(master);
  music.connect(reverb);

  const sfx = ctx.createGain();
  sfx.gain.value = 0.7;
  sfx.connect(master);
  const sfxWet = ctx.createGain();
  sfxWet.gain.value = 0.4;
  sfx.connect(sfxWet).connect(reverb);

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

  engine = { ctx, master, music, sfx, noise };
  return engine;
}

/** Monte ou baisse le volume général en douceur */
export function fadeMaster(to: number, seconds = 1.2) {
  const { ctx, master } = getEngine();
  const t = ctx.currentTime;
  master.gain.cancelScheduledValues(t);
  master.gain.setValueAtTime(master.gain.value, t);
  master.gain.linearRampToValueAtTime(to, t + seconds);
}

/** Note de boîte à musique : sinus + harmonique aiguë, attaque nette, extinction lente */
export function bell(out: AudioNode, freq: number, when: number, duration = 2.2, volume = 0.18) {
  const { ctx } = getEngine();
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, when);
  g.gain.linearRampToValueAtTime(volume, when + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  g.connect(out);
  for (const [mult, amp] of [[1, 1], [4.01, 0.12], [2, 0.18]] as const) {
    const o = ctx.createOscillator();
    const og = ctx.createGain();
    o.frequency.value = freq * mult;
    og.gain.value = amp;
    o.connect(og).connect(g);
    o.start(when);
    o.stop(when + duration + 0.05);
  }
}

/** Nappe douce : deux triangles légèrement désaccordés, filtrés, qui montent et descendent lentement */
export function pad(out: AudioNode, freq: number, when: number, duration: number, volume = 0.035) {
  const { ctx } = getEngine();
  const f = ctx.createBiquadFilter();
  f.type = "lowpass";
  f.frequency.value = 900;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, when);
  g.gain.linearRampToValueAtTime(volume, when + duration * 0.4);
  g.gain.linearRampToValueAtTime(0, when + duration);
  f.connect(g).connect(out);
  for (const detune of [-6, 6]) {
    const o = ctx.createOscillator();
    o.type = "triangle";
    o.frequency.value = freq;
    o.detune.value = detune;
    o.connect(f);
    o.start(when);
    o.stop(when + duration + 0.05);
  }
}

/** Souffle de bruit filtré (papier, vent) */
export function noiseBurst(out: AudioNode, when: number, duration: number, { from = 800, to = 3000, q = 1, volume = 0.2 } = {}) {
  const { ctx, noise } = getEngine();
  const src = ctx.createBufferSource();
  src.buffer = noise;
  src.loop = true;
  const f = ctx.createBiquadFilter();
  f.type = "bandpass";
  f.Q.value = q;
  f.frequency.setValueAtTime(from, when);
  f.frequency.exponentialRampToValueAtTime(to, when + duration);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, when);
  g.gain.linearRampToValueAtTime(volume, when + duration * 0.3);
  g.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  src.connect(f).connect(g).connect(out);
  src.start(when, Math.random() * 0.5);
  src.stop(when + duration + 0.05);
}

export const midi = (n: number) => 440 * 2 ** ((n - 69) / 12);
