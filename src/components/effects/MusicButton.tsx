import { useRef, useState } from "react";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";

// Bouton musique flottant (affiché seulement si site.music est rempli).
export function MusicButton() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  if (!site.music) return null;

  const toggle = () => {
    const a = audio.current!;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {});
    else (a.pause(), setPlaying(false));
  };

  return (
    <>
      <audio ref={audio} src={asset(site.music)} loop preload="none" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Couper la musique" : "Lancer la musique"}
        className="fixed right-5 bottom-5 z-50 grid h-13 w-13 cursor-pointer place-items-center rounded-full bg-accent shadow-lg"
      >
        <span className="flex h-4.5 items-end gap-[3px]">
          {[0, 0.2, 0.4].map((d) => (
            <i
              key={d}
              className={cn("block h-1.5 w-[3px] rounded bg-on-accent", playing && "animate-[eq_.9s_ease-in-out_infinite]")}
              style={{ animationDelay: `${d}s` }}
            />
          ))}
        </span>
      </button>
      <style>{"@keyframes eq{50%{height:18px}}"}</style>
    </>
  );
}
