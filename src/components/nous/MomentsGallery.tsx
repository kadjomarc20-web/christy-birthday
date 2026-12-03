import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { moments } from "@/data/nous";
import { Photo } from "@/components/ui/Photo";

// Galerie horizontale « épinglée » : on défile vers le bas, les photos glissent vers la gauche.
// La section est aussi haute que la distance à parcourir ; l'intérieur reste collé (sticky).
export function MomentsGallery() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => setDistance(Math.max(0, (track.current?.scrollWidth ?? 0) - innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current!);
    addEventListener("resize", measure);
    return () => (ro.disconnect(), removeEventListener("resize", measure));
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useSpring(useTransform(scrollYProgress, [0, 1], [0, -distance]), { stiffness: 120, damping: 30 });

  return (
    <section ref={section} style={{ height: `calc(100svh + ${distance}px)` }} className="relative">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex w-max gap-8 px-[4vw]">
          {moments.map((m, i) => (
            <figure key={m.src} className={`m-0 w-[clamp(240px,30vw,380px)] shrink-0 ${i % 2 ? "" : "mt-12"}`}>
              <Photo src={m.src} alt={m.caption} className="aspect-[3/4] rounded-3xl shadow-[0_30px_50px_-30px_rgba(74,13,34,.5)]" />
              <figcaption className="mt-3 font-hand text-2xl font-semibold text-accent">
                {m.caption}
                {m.date && <span className="ml-2 text-base text-muted">· {m.date}</span>}
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
