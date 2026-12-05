import Lenis from "lenis";

// Défilement fluide (Lenis) : la page glisse avec de l'inertie au lieu de sauter.
// Le scroll reste celui du navigateur : useScroll, sticky, etc. fonctionnent comme avant.
// Au doigt, le défilement natif du téléphone est gardé (déjà fluide).
let lenis: Lenis | null = null;
let frame = 0;

export function startSmoothScroll() {
  if (lenis || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true, allowNestedScroll: true });
  const raf = (t: number) => {
    lenis?.raf(t);
    frame = requestAnimationFrame(raf);
  };
  frame = requestAnimationFrame(raf);
}

export function stopSmoothScroll() {
  cancelAnimationFrame(frame);
  lenis?.destroy();
  lenis = null;
}

/** Remonte en haut tout de suite (changement de page) */
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else scrollTo(0, 0);
}

/** Bloque / débloque le défilement de la page (menu, lettre) */
export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop();
  else lenis?.start();
  document.body.style.overflow = locked ? "hidden" : "";
}
