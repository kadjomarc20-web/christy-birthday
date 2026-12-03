import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { motionSettings } from "@/data/motion";
import type { HerPhoto } from "@/data/photos";
import { Photo } from "@/components/ui/Photo";

const g = motionSettings.gallery;
const rand = ([a, b]: readonly number[]) => a + Math.random() * (b - a);

type Props = { photo: HerPhoto; index: number; offset: number; still: boolean };

// Une photo façon polaroïd qui tourne en 3D pendant qu'elle traverse l'écran
// (technique « Rotating On-Scroll Animations » de Codrops) :
// elle part d'un angle au hasard, passe à plat au milieu en reculant un peu, et repart à l'angle opposé.
export function RotatingPhoto({ photo, index, offset, still }: Props) {
  const ref = useRef<HTMLLIElement>(null);
  const [r] = useState(() => ({ x: rand(g.rotateX), y: rand(g.rotateY), z: rand(g.rotateZ) }));
  // De « le haut entre à 20 % sous l'écran » à « le bas sort à 20 % au-dessus »
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 120%", "end -20%"] });
  const rotateX = useTransform(p, [0, 1], [r.x, -r.x]);
  const rotateY = useTransform(p, [0, 1], [r.y, -r.y]);
  const rotateZ = useTransform(p, [0, 1], [r.z, -r.z]);
  const z = useTransform(p, (v) => Math.sin(v * Math.PI) * -g.depth);

  return (
    <li ref={ref} className="relative w-[clamp(250px,40vw,440px)] list-none" style={{ perspective: g.perspective, transform: `translateX(${offset}px)` }}>
      <motion.figure
        style={still ? undefined : { rotateX, rotateY, rotateZ, z }}
        className="m-0 rounded-[4px] bg-white p-3 pb-14 shadow-[0_30px_60px_-25px_rgba(74,13,34,.45)] will-change-transform"
      >
        <Photo src={photo.src} alt={photo.caption} className="aspect-[4/5] w-full rounded-[2px]" />
        <figcaption className="absolute inset-x-0 bottom-3 text-center font-hand text-2xl font-semibold text-[#6e1634]">
          <span className="mr-2 font-serif text-base text-[#c9a35c] italic">{String(index + 1).padStart(2, "0")}</span>
          {photo.caption}
        </figcaption>
      </motion.figure>
    </li>
  );
}
