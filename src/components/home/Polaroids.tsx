import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { polaroids } from "@/data/home";
import { Photo } from "@/components/ui/Photo";
import { HeartIcon } from "@/components/ui/HeartIcon";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const layout = [
  { className: "left-[4%] top-[6%] h-[70%] w-[58%] z-[2]", rotate: -7, depth: 14 },
  { className: "right-0 top-0 h-[56%] w-[48%] z-[1]", rotate: 6, depth: 24 },
  { className: "right-[8%] bottom-0 h-[56%] w-[50%] z-[3]", rotate: -2, depth: 34 },
];

// Les 3 polaroïds du héro : arrivée en rebond, puis ils suivent légèrement la souris.
export function Polaroids() {
  const finePointer = useMediaQuery("(pointer: fine)");
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 15 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 15 });

  const onMove = (e: React.PointerEvent) => {
    if (!finePointer) return;
    mx.set(e.clientX / innerWidth - 0.5);
    my.set(e.clientY / innerHeight - 0.5);
  };

  return (
    <div onPointerMove={onMove} className="relative h-[340px] sm:h-[420px] md:h-[min(560px,62vh)]">
      {polaroids.map((p, i) => (
        <PolaroidCard key={p.src} index={i} mx={mx} my={my} {...p} />
      ))}
      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.4, type: "spring" }} className="absolute bottom-[12%] left-0 z-[4] -rotate-12 text-accent">
        <HeartIcon className="h-10 w-10" />
      </motion.span>
      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.55, type: "spring" }} className="absolute top-[46%] -right-[2%] z-[4] text-3xl text-gold">
        ✦
      </motion.span>
    </div>
  );
}

type CardProps = { index: number; src: string; caption: string; mx: ReturnType<typeof useSpring>; my: ReturnType<typeof useSpring> };

function PolaroidCard({ index, src, caption, mx, my }: CardProps) {
  const { className, rotate, depth } = layout[index];
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);

  return (
    <motion.figure
      style={{ x, y, rotate }}
      initial={{ opacity: 0, scale: 0.7, y: 60 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.5 + index * 0.15, type: "spring", stiffness: 120, damping: 14 }}
      className={`absolute m-0 rounded-[4px] bg-white p-3 pb-12 shadow-[0_30px_60px_-25px_rgba(74,13,34,.45)] ${className}`}
    >
      <Photo src={src} className="h-full w-full rounded-[2px]" />
      <figcaption className="absolute inset-x-0 bottom-2.5 text-center font-hand text-2xl font-semibold text-[#6e1634]">{caption}</figcaption>
    </motion.figure>
  );
}
