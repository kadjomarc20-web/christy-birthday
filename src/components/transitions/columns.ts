import { animate, stagger } from "motion";
import { motionSettings } from "@/data/motion";
import type { PageTransition, TransitionContext } from "./types";
import { centerHeart, panel } from "./helpers";

const COUNT = 5;
const inOut: [number, number, number, number] = [0.65, 0, 0.35, 1];

function bands({ layer }: TransitionContext, origin: "origin-bottom" | "origin-top") {
  return Array.from({ length: COUNT }, (_, i) =>
    panel(layer, `absolute inset-y-0 bg-wine ${origin}`, {
      left: `${(i * 100) / COUNT}%`,
      width: `${100 / COUNT + 0.3}%`,
      filter: i % 2 ? "brightness(1.18)" : "",
    }),
  );
}

// « columns » : des colonnes montent l'une après l'autre, puis repartent vers le haut.
export const columns: PageTransition = {
  name: "columns",

  async cover(ctx) {
    const els = bands(ctx, "origin-bottom");
    await animate(els, { scaleY: [0, 1] }, { duration: motionSettings.pageTransition.coverSeconds * 0.75, ease: inOut, delay: stagger(0.06) });
  },

  async reveal(ctx) {
    const els = bands(ctx, "origin-top");
    const icon = centerHeart(ctx.layer);
    await animate(icon, { scale: [1, 1.25], opacity: [1, 0] }, { duration: 0.25 });
    await animate(els, { scaleY: [1, 0] }, { duration: motionSettings.pageTransition.revealSeconds * 0.7, ease: inOut, delay: stagger(0.06) });
  },
};
