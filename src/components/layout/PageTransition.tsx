import { useState } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { HeartIcon } from "@/components/ui/HeartIcon";

// Garde la page sortante affichée pendant son animation de sortie.
function FrozenOutlet() {
  const outlet = useOutlet();
  const [frozen] = useState(outlet);
  return frozen;
}

const ease = [0.65, 0, 0.35, 1] as const;

// Changement de page : un rideau bordeaux (avec un petit cœur) couvre l'écran,
// la page change, puis le rideau remonte.
export function PageTransition() {
  const { pathname } = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
      <motion.div key={pathname}>
        <FrozenOutlet />
        {/* entrée : le rideau part vers le haut */}
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[90] grid origin-top place-items-center bg-wine"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0, transition: { duration: 0.7, ease, delay: 0.1 } }}
          exit={{ scaleY: 0 }}
        >
          <HeartIcon className="h-10 w-10 text-rose" />
        </motion.div>
        {/* sortie : le rideau monte depuis le bas */}
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[90] grid origin-bottom place-items-center bg-wine"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 1, transition: { duration: 0.6, ease } }}
        >
          <HeartIcon className="h-10 w-10 text-rose" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
