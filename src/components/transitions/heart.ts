import { animate } from "motion";
import { motionSettings } from "@/data/motion";
import type { PageTransition } from "./types";
import { centerHeart, fullscreenSvg, heartCoverScale, heartGroup, svgEl, tween } from "./helpers";

const inOut: [number, number, number, number] = [0.65, 0, 0.35, 1];
let maskId = 0;

// « heart » : un cœur bordeaux grandit depuis l'endroit du clic jusqu'à couvrir l'écran,
// puis un trou en forme de cœur s'ouvre au centre et dévoile la nouvelle page (comme le chargement).
export const heart: PageTransition = {
  name: "heart",

  async cover({ layer, origin, width, height }) {
    const svg = fullscreenSvg(layer, width, height);
    const h = heartGroup(svg, "var(--wine)");
    h.place(origin.x, origin.y);
    h.scale(0);
    const end = heartCoverScale(origin.x, origin.y, width, height);
    await tween(0, end, motionSettings.pageTransition.coverSeconds, inOut, h.scale);
    const icon = centerHeart(layer);
    await animate(icon, { scale: [0, 1] }, { duration: 0.25, ease: [0.22, 1, 0.36, 1] });
  },

  async reveal({ layer, width, height }) {
    // État de départ : écran couvert, avec un trou (encore invisible) au centre
    const id = `pt-heart-${++maskId}`;
    const svg = fullscreenSvg(layer, width, height);
    const mask = svgEl(svgEl(svg, "defs"), "mask", { id, maskUnits: "userSpaceOnUse" });
    svgEl(mask, "rect", { width: "100%", height: "100%", fill: "white" });
    const hole = heartGroup(mask, "black");
    hole.place(width / 2, height / 2);
    hole.scale(0);
    svgEl(svg, "rect", { width: "100%", height: "100%", fill: "var(--wine)", mask: `url(#${id})` });
    const icon = centerHeart(layer);

    const end = heartCoverScale(width / 2, height / 2, width, height);
    await animate(icon, { scale: [1, 1.25], opacity: [1, 0] }, { duration: 0.3 });
    await tween(0, end, motionSettings.pageTransition.revealSeconds, [0.7, 0, 0.3, 1], hole.scale);
  },
};
