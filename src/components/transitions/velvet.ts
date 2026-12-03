import { animate } from "motion";
import { motionSettings } from "@/data/motion";
import type { PageTransition, TransitionContext } from "./types";
import { centerHeart, panel } from "./helpers";

const inOut: [number, number, number, number] = [0.65, 0, 0.35, 1];

// Velours : plis verticaux (bandes claires et sombres), ombre en haut et en bas, frange dorée.
const velvet = [
  "linear-gradient(to bottom, rgba(0,0,0,.35), transparent 18%, transparent 75%, rgba(0,0,0,.45))",
  "repeating-linear-gradient(90deg, #3a0717 0, #7a1a3a 2.2vw, #52102a 3.6vw, #3a0717 5vw)",
].join(",");
const fringe = "repeating-linear-gradient(90deg, #d9b56f 0 6px, #a8823f 6px 9px)";

function curtains({ layer }: TransitionContext) {
  const make = (side: "left" | "right") => {
    const el = panel(layer, `absolute inset-y-0 ${side === "left" ? "left-0 origin-left" : "right-0 origin-right"} w-[50.5%]`, {
      background: velvet,
      boxShadow: side === "left" ? "inset -18px 0 30px -12px rgba(0,0,0,.6)" : "inset 18px 0 30px -12px rgba(0,0,0,.6)",
    });
    panel(el, "absolute inset-x-0 bottom-0 h-3", { background: fringe });
    return el;
  };
  return [make("left"), make("right")];
}

// « velvet » : un rideau de théâtre se ferme depuis les côtés (les plis se resserrent),
// puis s'ouvre sur la nouvelle page. Réservé aux grands moments (l'invitation).
export const velvetCurtain: PageTransition = {
  name: "velvet",

  async cover(ctx) {
    const [left, right] = curtains(ctx);
    await animate([left, right], { scaleX: [0, 1] }, { duration: motionSettings.pageTransition.coverSeconds * 1.15, ease: inOut });
    const icon = centerHeart(ctx.layer, "#d9b56f");
    await animate(icon, { scale: [0, 1] }, { duration: 0.3, ease: [0.22, 1, 0.36, 1] });
  },

  async reveal(ctx) {
    const [left, right] = curtains(ctx);
    const icon = centerHeart(ctx.layer, "#d9b56f");
    await animate(icon, { scale: [1, 1.25], opacity: [1, 0] }, { duration: 0.3 });
    await animate([left, right], { scaleX: [1, 0] }, { duration: motionSettings.pageTransition.revealSeconds * 1.3, ease: inOut });
  },
};
