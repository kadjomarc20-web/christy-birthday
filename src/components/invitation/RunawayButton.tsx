import { useRef, useState } from "react";
import { animate, motion, useMotionValue } from "motion/react";
import { noTexts } from "@/data/invitation";
import { sound } from "@/lib/audio/sound";
import { vibrate } from "@/lib/haptics";

// Le bouton « Non » qui s'enfuit dès qu'on essaie de cliquer dessus.
// Il reste dans la partie visible de `bounds` (la carte d'invitation).
export function RunawayButton({ bounds, onFlee }: { bounds: React.RefObject<HTMLElement | null>; onFlee: (count: number) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [count, setCount] = useState(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);

  const flee = (e?: React.SyntheticEvent) => {
    e?.preventDefault();
    const card = bounds.current?.getBoundingClientRect();
    const b = ref.current?.getBoundingClientRect();
    if (!card || !b) return;
    const baseLeft = b.left - x.get();
    const baseTop = b.top - y.get();
    const top = Math.max(card.top, 0) + 20;
    const bottom = Math.min(card.bottom, innerHeight) - 20;
    const tx = card.left + 20 + Math.random() * (card.width - b.width - 40);
    const ty = top + Math.random() * Math.max(0, bottom - top - b.height);
    const opts = { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const };
    animate(x, tx - baseLeft, opts);
    animate(y, ty - baseTop, opts);
    animate(rotate, Math.random() * 20 - 10, opts);
    sound.play("pop");
    vibrate(10);
    const next = count + 1;
    setCount(next);
    onFlee(next);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      style={{ x, y, rotate }}
      onPointerEnter={(e) => e.pointerType === "mouse" && flee()}
      onClick={flee}
      onTouchStart={flee}
      className="relative z-10 cursor-pointer rounded-full border border-line bg-surface px-6 py-3 text-muted"
    >
      {noTexts[Math.min(count, noTexts.length - 1)]}
    </motion.button>
  );
}
