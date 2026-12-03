import { motion } from "motion/react";
import { motionSettings } from "@/data/motion";

// Apparition (fondu + montée) quand l'élément arrive à l'écran.
// onLoad : anime au chargement plutôt qu'au scroll (utile dans le héro).
export function FadeIn({
  children,
  delay = 0,
  onLoad = false,
  className,
}: {
  children: React.ReactNode;
  /** en secondes */
  delay?: number;
  onLoad?: boolean;
  className?: string;
}) {
  const shown = { opacity: 1, y: 0 };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: motionSettings.revealDistance }}
      {...(onLoad ? { animate: shown } : { whileInView: shown, viewport: { once: true, margin: "0px 0px -80px 0px" } })}
      transition={{ delay, duration: 0.8, ease: motionSettings.ease }}
    >
      {children}
    </motion.div>
  );
}
