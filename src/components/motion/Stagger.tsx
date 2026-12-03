import { motion, type Variants } from "motion/react";
import { motionSettings } from "@/data/motion";

// Apparition en cascade : le parent attend d'être à l'écran,
// puis ses StaggerItem apparaissent l'un après l'autre.
export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: motionSettings.stagger } },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: motionSettings.revealDistance },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: motionSettings.ease } },
};

export function Stagger({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -80px 0px" }}>
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={staggerChild}>
      {children}
    </motion.div>
  );
}
