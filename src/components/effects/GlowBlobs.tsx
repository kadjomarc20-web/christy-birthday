import { motion, useReducedMotion, useTransform } from "motion/react";
import { useTilt } from "@/hooks/useTilt";
import { cn } from "@/lib/cn";

// Taches de couleur floues qui dérivent lentement : le fond coloré dont le verre a besoin.
// Dégradés radiaux (pas de filter: blur) pour rester léger sur téléphone.
const blobs = [
  { color: "var(--rose)", className: "left-[-8%] top-[5%] h-[55%] w-[45%]", x: [0, 60, 0], y: [0, 40, 0], duration: 16 },
  { color: "var(--gold)", className: "right-[-5%] top-[20%] h-[50%] w-[40%]", x: [0, -50, 0], y: [0, 60, 0], duration: 19 },
  { color: "var(--accent)", className: "left-[30%] bottom-[-10%] h-[55%] w-[45%]", x: [0, 40, 0], y: [0, -50, 0], duration: 22 },
];

export function GlowBlobs({ className }: { className?: string }) {
  const still = useReducedMotion();
  // Les taches glissent dans le sens inverse de la souris / de l'inclinaison : effet de profondeur
  const tilt = useTilt({ stiffness: 30, damping: 14 });
  const x = useTransform(tilt.x, (v) => v * -80);
  const y = useTransform(tilt.y, (v) => v * -60);
  return (
    <motion.div aria-hidden style={{ x, y }} className={cn("pointer-events-none absolute -inset-20 -z-10 overflow-hidden", className)}>
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={cn("absolute rounded-full opacity-60 dark:opacity-45", b.className)}
          style={{ background: `radial-gradient(closest-side, ${b.color}, transparent)` }}
          animate={still ? undefined : { x: b.x, y: b.y, scale: [1, 1.12, 1] }}
          transition={{ duration: b.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </motion.div>
  );
}
