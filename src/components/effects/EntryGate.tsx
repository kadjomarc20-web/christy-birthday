import { useRef } from "react";
import { animate, motion } from "motion/react";
import { Headphones } from "lucide-react";
import { site } from "@/data/site";
import { sound } from "@/lib/audio/sound";
import { requestTiltPermission } from "@/lib/orientation";
import { vibrate } from "@/lib/haptics";
import { HeartIcon } from "@/components/ui/HeartIcon";

// Écran d'entrée : « mets tes écouteurs ». Le clic sert aussi de geste pour
// démarrer le son et demander l'accès au gyroscope (obligatoire sur iPhone).
export function EntryGate({ onEnter }: { onEnter: () => void }) {
  const root = useRef<HTMLDivElement>(null);

  const enter = async (withSound: boolean) => {
    requestTiltPermission();
    if (withSound) sound.enable();
    vibrate(20);
    await animate(root.current!.querySelector("[data-content]")!, { opacity: 0, y: -16, filter: "blur(6px)" }, { duration: 0.6 });
    onEnter();
  };

  const item = (delay: number) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } });

  return (
    <div ref={root} className="fixed inset-0 z-[110] grid place-items-center bg-[radial-gradient(70%_60%_at_50%_40%,#6e1634,#2b0a16)] px-6 text-center text-[#fdf6ef]">
      <div data-content className="flex max-w-2xl flex-col items-center">
        <motion.div {...item(0.1)} className="mb-8 text-[#f4b9c8]">
          <HeartIcon className="heartbeat h-12 w-12" />
        </motion.div>
        <motion.p {...item(0.3)} className="mb-4 text-xs tracking-[.3em] text-[#f4b9c8] uppercase">
          Une surprise pour toi, {site.herName}
        </motion.p>
        <motion.h1 {...item(0.5)} className="mb-3 text-[clamp(2.2rem,8vw,3.6rem)] leading-[1.05]">
          Mets tes écouteurs
          <br />
          <em className="text-[#f4b9c8]">et laisse-toi porter.</em>
        </motion.h1>
        <motion.p {...item(0.7)} className="mb-10 flex items-center gap-2 text-sm text-white/60">
          <Headphones size={16} /> L'expérience est plus belle avec le son
        </motion.p>
        <motion.div {...item(0.9)} className="flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={() => enter(true)}
            className="cursor-pointer rounded-full bg-[#f4b9c8] px-8 py-4 font-medium text-[#4a0d22] shadow-[0_10px_40px_-10px_#f4b9c8] transition-transform hover:scale-105"
          >
            Entrer avec le son
          </button>
          <button type="button" onClick={() => enter(false)} className="cursor-pointer text-sm text-white/60 underline-offset-4 hover:underline">
            Entrer sans le son
          </button>
        </motion.div>
      </div>
    </div>
  );
}
