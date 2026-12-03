import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { photos } from "@/data/photos";
import { site } from "@/data/site";
import { RotatingPhoto } from "./RotatingPhoto";

// La galerie de la page Photos :
//  - les photos en colonne, décalées en vague (x = sin(i × 0,45) × amplitude) et qui se chevauchent un peu ;
//  - chacune tourne en 3D au scroll (RotatingPhoto) ;
//  - derrière, son prénom en très grand traverse l'écran.
export function RotatingGallery() {
  const ref = useRef<HTMLElement>(null);
  const still = !!useReducedMotion();
  const [amplitude, setAmplitude] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const w = innerWidth;
      const item = Math.min(Math.max(250, w * 0.4), 440);
      setAmplitude(Math.max(0, Math.min(w * 0.2, (w - item) / 2 - 12)));
    };
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bandX = useTransform(scrollYProgress, [0, 1], ["10%", "-55%"]);

  return (
    <section ref={ref} className="relative py-[18vh]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="sticky top-0 flex h-svh items-center overflow-hidden">
          <motion.p style={still ? undefined : { x: bandX }} className="font-script text-[clamp(6rem,18vw,16rem)] leading-none whitespace-nowrap text-accent/15">
            {Array(4).fill(site.herName).join(" · ")}
          </motion.p>
        </div>
      </div>
      <ol className="relative m-0 flex flex-col items-center gap-0 p-0 [&>li+li]:-mt-16 md:[&>li+li]:-mt-24">
        {photos.map((p, i) => (
          <RotatingPhoto key={p.src} photo={p} index={i} offset={Math.sin(i * 0.45) * amplitude} still={still} />
        ))}
      </ol>
    </section>
  );
}
