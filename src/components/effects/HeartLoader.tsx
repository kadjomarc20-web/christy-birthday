import { useEffect, useRef } from "react";
import { animate } from "motion";
import { HEART_PATH } from "@/lib/heart";
import { motionSettings } from "@/data/motion";

type Props = {
  /** Appelé quand le cœur commence à s'ouvrir sur le site (on affiche alors la page) */
  onReveal: () => void;
  /** Appelé quand le rideau a fini de remonter */
  onDone: () => void;
};

// Écran de chargement :
// 1. le cœur se dessine (pointe → gauche → creux → droite → pointe) avec un compteur 0 → 100 %
// 2. il se remplit, bat une fois et rétrécit un peu
// 3. il devient une « fenêtre » sur le site (masque SVG) qui grandit, pendant que le rideau remonte.
export function HeartLoader({ onReveal, onDone }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onReveal, onDone });
  callbacks.current = { onReveal, onDone };

  useEffect(() => {
    const root = ref.current!;
    const q = <T extends Element>(s: string) => root.querySelector(s) as T;
    const svg = q<SVGSVGElement>("svg");
    const groups = [q<SVGGElement>("#draw-pos"), q<SVGGElement>("#hole-pos")];
    const drawScale = q<SVGGElement>("#draw-scale");
    const holeScale = q<SVGGElement>("#hole-scale");
    const stroke = q<SVGPathElement>("#heart-stroke");
    const fill = q<SVGPathElement>("#heart-fill");
    const label = q<HTMLDivElement>("[data-label]");
    const count = q<HTMLSpanElement>("[data-count]");
    const barFill = q<HTMLDivElement>("[data-bar-fill]");
    const rider = q<HTMLDivElement>("[data-rider]");

    const heart = { k: 1, hole: 0, base: 1 };
    const layout = () => {
      const W = innerWidth, H = innerHeight;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      groups.forEach((g) => g.setAttribute("transform", `translate(${W / 2} ${H * 0.44})`));
      heart.base = (Math.min(W, H) * 0.36) / 84; // le cœur fait ~36 % du plus petit côté
    };
    const render = () => {
      drawScale.setAttribute("transform", `scale(${heart.k * heart.base})`);
      holeScale.setAttribute("transform", `scale(${heart.hole * heart.base})`);
    };
    layout();
    render();
    const onResize = () => (layout(), render());
    addEventListener("resize", onResize);

    const speed = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.4 : 1;
    const pageReady = Promise.all([
      document.fonts?.ready,
      new Promise((r) => (document.readyState === "complete" ? r(null) : addEventListener("load", r, { once: true }))),
    ]);
    let stopped = false;
    const running: { stop: () => void }[] = [];
    const run = <T extends { stop: () => void }>(c: T) => (running.push(c), c);
    const tween = (from: number, to: number, duration: number, set: (v: number) => void, ease: [number, number, number, number] = [0.45, 0, 0.55, 1]) =>
      run(animate(from, to, { duration: duration * speed, ease, onUpdate: (v) => (set(v), render()) }));

    (async () => {
      await run(
        animate(0, 100, {
          duration: motionSettings.loaderDrawSeconds * speed,
          ease: [0.45, 0, 0.55, 1],
          onUpdate: (p) => {
            count.textContent = String(Math.round(p));
            barFill.style.width = `${p}%`;
            rider.style.left = `${p}%`;
            stroke.style.strokeDashoffset = String(1 - p / 100);
          },
        }),
      );
      await pageReady;
      if (stopped) return;
      // Arrivé au bout, le petit cœur saute de joie avant que tout s'efface
      await run(animate(rider, { y: [0, -14, 0], scale: [1, 1.25, 1] }, { duration: 0.5 * speed, ease: [0.22, 1, 0.36, 1] }));
      run(animate(label, { opacity: 0, y: 10 }, { duration: 0.4 }));
      await run(animate(fill, { opacity: 1 }, { duration: 0.6 * speed }));
      await tween(1, 1.08, 0.25, (v) => (heart.k = v), [0.22, 1, 0.36, 1]);
      await tween(1.08, 0.8, 0.6, (v) => (heart.k = v));
      if (stopped) return;
      // Le cœur devient une fenêtre sur le site…
      heart.hole = heart.k;
      render();
      fill.style.opacity = stroke.style.opacity = "0";
      callbacks.current.onReveal();
      // …qui grandit pendant que le rideau remonte doucement
      tween(0.8, 14, 1.8, (v) => (heart.hole = v), [0.55, 0, 0.9, 0.4]);
      await new Promise((r) => setTimeout(r, 700 * speed));
      await run(animate(root, { y: "-100%" }, { duration: 1.4 * speed, ease: [0.65, 0, 0.35, 1] }));
      if (!stopped) callbacks.current.onDone();
    })();

    return () => {
      stopped = true;
      running.forEach((c) => c.stop());
      removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="fixed inset-0 z-[100]">
      <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <mask id="heart-mask" maskUnits="userSpaceOnUse">
            <rect width="100%" height="100%" fill="white" />
            <g id="hole-pos">
              <g id="hole-scale" transform="scale(0)">
                <path d={HEART_PATH} transform="translate(-50 -50)" fill="black" />
              </g>
            </g>
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="var(--wine)" mask="url(#heart-mask)" />
        <g id="draw-pos">
          <g id="draw-scale">
            <path id="heart-fill" d={HEART_PATH} transform="translate(-50 -50)" fill="#e58fa8" opacity={0} />
            <path
              id="heart-stroke"
              d={HEART_PATH}
              transform="translate(-50 -50)"
              pathLength={1}
              fill="none"
              stroke="#f4b9c8"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={1}
              strokeDashoffset={1}
              style={{ filter: "drop-shadow(0 0 6px rgba(244,185,200,.6))" }}
            />
          </g>
        </g>
      </svg>
      <div data-label className="absolute inset-x-0 bottom-[9vh] flex flex-col items-center gap-3 text-center text-[#f4b9c8]">
        <span className="font-serif text-lg italic opacity-80">Une surprise se prépare…</span>
        {/* Barre de progression : un petit cœur glisse au bout du remplissage */}
        <div className="relative mt-3 h-3.5 w-[min(260px,62vw)] rounded-full border-2 border-[#f4b9c8] p-[2px]">
          <div data-bar-fill className="h-full w-0 rounded-full bg-[#e58fa8]" />
          <div data-rider className="absolute top-1/2 left-0 h-9 w-9 -translate-x-1/2 -translate-y-1/2">
            <svg viewBox="4 8 92 84" className="h-full w-full animate-[beat_1.1s_ease-in-out_infinite] drop-shadow-[0_0_6px_rgba(244,185,200,.6)]">
              <path d={HEART_PATH} fill="#fde7ee" stroke="#e58fa8" strokeWidth={7} strokeLinejoin="round" />
              <path d="M66 26 C74 24 80 28 82 35" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.9} />
            </svg>
          </div>
        </div>
        <span className="font-serif text-sm tabular-nums opacity-70">
          <span data-count>0</span>%
        </span>
      </div>
    </div>
  );
}
