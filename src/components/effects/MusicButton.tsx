import { sound, useSoundOn } from "@/lib/audio/sound";
import { cn } from "@/lib/cn";

// Bouton son flottant (pastille de verre) : coupe ou relance la musique et les bruitages.
export function MusicButton() {
  const on = useSoundOn();
  return (
    <>
      <button
        type="button"
        onClick={() => sound.toggle()}
        aria-label={on ? "Couper le son" : "Activer le son"}
        aria-pressed={on}
        className="glass fixed right-5 bottom-5 z-50 grid h-13 w-13 cursor-pointer place-items-center rounded-full text-accent"
      >
        <span className="flex h-4.5 items-end gap-[3px]">
          {[0, 0.2, 0.4].map((d) => (
            <i
              key={d}
              className={cn("block h-1.5 w-[3px] rounded bg-current", on && "animate-[eq_.9s_ease-in-out_infinite]", !on && "opacity-50")}
              style={{ animationDelay: `${d}s` }}
            />
          ))}
        </span>
      </button>
      <style>{"@keyframes eq{50%{height:18px}}"}</style>
    </>
  );
}
