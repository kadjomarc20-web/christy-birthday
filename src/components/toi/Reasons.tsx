import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { reasons } from "@/data/toi";
import { burstFrom } from "@/lib/burst";
import { sound } from "@/lib/audio/sound";
import { vibrate } from "@/lib/haptics";
import { HeartIcon } from "@/components/ui/HeartIcon";

// Un cœur qui bat : chaque clic affiche une raison (et une petite explosion de cœurs).
export function Reasons() {
  const [i, setI] = useState(-1);

  const next = (e: React.MouseEvent<HTMLButtonElement>) => {
    setI((v) => (v + 1) % reasons.length);
    burstFrom(e.currentTarget, 10);
    sound.play("pop");
    vibrate(15);
  };

  return (
    <div className="flex flex-col items-center text-center">
      <button type="button" onClick={next} aria-label="Afficher une raison" className="my-8 h-36 w-36 cursor-pointer text-accent drop-shadow-[0_12px_20px_rgba(110,22,52,.4)]">
        <HeartIcon className="heartbeat h-full w-full" />
      </button>
      <div className="min-h-[6.5rem] max-w-2xl" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="font-serif text-2xl italic md:text-4xl"
          >
            {i < 0 ? "Chaque clic, une raison pour laquelle je t'aime." : reasons[i]}
          </motion.p>
        </AnimatePresence>
      </div>
      <p className="mt-4 text-sm tracking-widest text-muted">
        {Math.max(i + 1, 0)} / {reasons.length}
      </p>
    </div>
  );
}
