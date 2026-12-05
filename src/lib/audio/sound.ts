import { useSyncExternalStore } from "react";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { fadeMaster, getEngine } from "./engine";
import { startAmbient, stopAmbient } from "./ambient";
import { sfx, type SfxName } from "./sfx";

// Le son du site, allumé ou coupé. Une seule source de vérité, lisible depuis n'importe quel composant.
// Musique : le fichier de site.music s'il existe, sinon la berceuse générée (ambient.ts).
let on = false;
let file: HTMLAudioElement | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function startMusic() {
  if (site.music) {
    file ??= Object.assign(new Audio(asset(site.music)), { loop: true, volume: 0.6 });
    void file.play().catch(() => {});
  } else startAmbient();
}
function stopMusic() {
  file?.pause();
  stopAmbient();
}

export const sound = {
  get on() {
    return on;
  },
  /** À appeler pendant un clic (les navigateurs l'exigent pour démarrer le son) */
  enable() {
    const { ctx } = getEngine();
    void ctx.resume();
    on = true;
    startMusic();
    fadeMaster(0.9, 2.5);
    emit();
  },
  disable() {
    on = false;
    fadeMaster(0, 0.8);
    setTimeout(() => !on && stopMusic(), 900);
    emit();
  },
  toggle() {
    if (on) sound.disable();
    else sound.enable();
  },
  /** Joue un bruitage si le son est allumé */
  play(name: SfxName) {
    if (on) sfx[name]();
  },
};

export function useSoundOn() {
  return useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => on,
  );
}
