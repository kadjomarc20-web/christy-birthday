import { animate } from "motion";
import { motionSettings } from "@/data/motion";
import type { PageTransition } from "./types";
import { panel } from "./helpers";
import { heart } from "./heart";
import { velvetCurtain } from "./velvet";
import { columns } from "./columns";

// Simple fondu, utilisé quand le téléphone demande moins d'animations.
const fade: PageTransition = {
  name: "fade",
  cover: async ({ layer }) => void (await animate(panel(layer, "absolute inset-0 bg-wine"), { opacity: [0, 1] }, { duration: 0.2 })),
  reveal: async ({ layer }) => void (await animate(panel(layer, "absolute inset-0 bg-wine"), { opacity: [1, 0] }, { duration: 0.25 })),
};

// Le registre : pour ajouter une transition, créer un fichier comme heart.ts et l'ajouter ici.
const registry: Record<string, PageTransition> = { heart, velvet: velvetCurtain, columns, fade };

/** Choisit la transition d'un lien (attribut data-transition), sinon celle par défaut */
export function getTransition(name?: string | null) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return fade;
  return registry[name ?? ""] ?? registry[motionSettings.pageTransition.default];
}

export type { PageTransition, TransitionContext } from "./types";
