import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { motionSettings } from "@/data/motion";

// L'élément est légèrement attiré par la souris, puis revient en place.
export function Magnetic({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const finePointer = useMediaQuery("(pointer: fine)");
  const reduce = useReducedMotion();
  const spring = { stiffness: 200, damping: 15, mass: 0.4 };
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);

  if (!finePointer || reduce) return <div className={className}>{children}</div>;

  const onMove = (e: React.PointerEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - (rect.left + rect.width / 2)) * motionSettings.magneticStrength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * motionSettings.magneticStrength);
  };
  return (
    <motion.div ref={ref} onPointerMove={onMove} onPointerLeave={() => (x.set(0), y.set(0))} style={{ x, y }} className={className}>
      {children}
    </motion.div>
  );
}
