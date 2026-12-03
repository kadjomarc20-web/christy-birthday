import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { motionSettings } from "@/data/motion";
import { cn } from "@/lib/cn";

// La carte s'incline en 3D vers la souris et se soulève un peu.
// Ordinateur uniquement ; rien ne bouge au doigt ni si les animations sont réduites.
export function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const finePointer = useMediaQuery("(pointer: fine)");
  const reduce = useReducedMotion();
  const spring = { stiffness: 250, damping: 20 };
  const rotateX = useSpring(useMotionValue(0), spring);
  const rotateY = useSpring(useMotionValue(0), spring);
  const scale = useSpring(useMotionValue(1), spring);

  if (!finePointer || reduce) return <div className={cn("h-full", className)}>{children}</div>;

  const onMove = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const max = motionSettings.tiltDegrees * 2;
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * max);
    rotateX.set(-((e.clientY - r.top) / r.height - 0.5) * max);
    scale.set(1.02);
  };
  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
  };

  return (
    <motion.div ref={ref} onPointerMove={onMove} onPointerLeave={reset} style={{ rotateX, rotateY, scale, transformPerspective: 900 }} className={cn("h-full", className)}>
      {children}
    </motion.div>
  );
}
