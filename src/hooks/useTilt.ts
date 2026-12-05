import { useEffect } from "react";
import { useMotionValue, useSpring } from "motion/react";
import { useMediaQuery } from "./useMediaQuery";

// Valeurs x et y entre -0,5 et 0,5 :
//  - sur ordinateur, la position de la souris dans la fenêtre ;
//  - sur téléphone, l'inclinaison de l'appareil (gyroscope), à partir de la position de départ.
export function useTilt(spring = { stiffness: 60, damping: 15 }) {
  const finePointer = useMediaQuery("(pointer: fine)");
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const x = useSpring(rx, spring);
  const y = useSpring(ry, spring);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const clamp = (v: number) => Math.max(-0.5, Math.min(0.5, v));
    if (finePointer) {
      const onMove = (e: PointerEvent) => (rx.set(e.clientX / innerWidth - 0.5), ry.set(e.clientY / innerHeight - 0.5));
      addEventListener("pointermove", onMove);
      return () => removeEventListener("pointermove", onMove);
    }
    let baseBeta: number | null = null;
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      baseBeta ??= e.beta;
      rx.set(clamp(e.gamma / 50));
      ry.set(clamp((e.beta - baseBeta) / 50));
    };
    addEventListener("deviceorientation", onTilt);
    return () => removeEventListener("deviceorientation", onTilt);
  }, [finePointer, rx, ry]);

  return { x, y };
}
