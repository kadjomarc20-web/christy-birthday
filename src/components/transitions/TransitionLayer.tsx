import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { getTransition, type TransitionContext } from ".";
import { scrollToTop } from "@/lib/smoothScroll";
import { sound } from "@/lib/audio/sound";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
const frames = (n: number) => new Promise<void>((r) => { const tick = () => (--n <= 0 ? r() : requestAnimationFrame(tick)); requestAnimationFrame(tick); });

/** Le chemin interne d'un lien (sans le préfixe du site), ou null si on ne doit pas l'intercepter */
function internalPath(a: HTMLAnchorElement, e: MouseEvent) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  if (a.target === "_blank" || a.hasAttribute("download")) return null;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || !url.pathname.startsWith(base)) return null;
  return (url.pathname.slice(base.length) || "/") + url.search;
}

// Le moteur des transitions de page (même cycle que le kit Interlude de Codrops) :
// clic sur un lien interne → la transition couvre l'écran → la page change dessous
// (le morceau de code de la page se charge pendant ce temps) → la transition dévoile la page.
// Un seul calque, toujours monté ; chaque lien peut choisir sa transition avec data-transition="velvet".
export function TransitionLayer() {
  const layer = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { pathname, key } = useLocation();
  const navType = useNavigationType();
  const busy = useRef(false);
  const current = useRef(pathname);
  current.current = pathname;

  const context = (x: number, y: number): TransitionContext => ({
    layer: layer.current!,
    origin: { x, y },
    width: innerWidth,
    height: innerHeight,
  });
  const begin = () => {
    busy.current = true;
    layer.current!.replaceChildren();
    layer.current!.style.pointerEvents = "auto";
  };
  const end = () => {
    layer.current!.replaceChildren();
    layer.current!.style.pointerEvents = "none";
    busy.current = false;
  };

  // Clics sur les liens : interceptés avant react-router (phase de capture)
  useEffect(() => {
    const onClick = async (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const to = internalPath(a, e);
      if (to === null) return;
      e.preventDefault();
      e.stopPropagation();
      if (busy.current || to === current.current) return;

      const t = getTransition(a.dataset.transition);
      // Clavier (Entrée) : pas de position de souris → on part du centre du lien
      const box = a.getBoundingClientRect();
      const ctx = e.detail === 0 ? context(box.left + box.width / 2, box.top + box.height / 2) : context(e.clientX, e.clientY);
      begin();
      sound.play("whoosh");
      try {
        await t.cover(ctx);
        await navigate(to); // attend aussi le chargement du code de la page
        scrollToTop();
        await frames(2);
        // reveal() reconstruit tout de suite un écran couvert : pas de flash entre les deux
        layer.current!.replaceChildren();
        await t.reveal(context(innerWidth / 2, innerHeight / 2));
      } finally {
        end();
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Bouton « retour » du navigateur : on couvre avant l'affichage, puis on dévoile
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) return void (first.current = false);
    if (navType !== "POP" || busy.current) return;
    begin();
    scrollToTop();
    getTransition().reveal(context(innerWidth / 2, innerHeight / 2)).finally(end);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  return <div ref={layer} aria-hidden className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" />;
}
