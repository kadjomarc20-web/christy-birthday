import type { UseFormRegisterReturn } from "react-hook-form";
import { moods } from "@/data/invitation";

// Cases à cocher en forme de pastilles (react-hook-form renvoie un tableau de valeurs).
export function MoodChips({ register }: { register: UseFormRegisterReturn }) {
  return (
    <fieldset className="mb-5">
      <legend className="mb-3 text-xs font-medium uppercase tracking-[.14em] text-accent">Ce qui te ferait plaisir</legend>
      <div className="flex flex-wrap gap-2.5">
        {moods.map((m) => (
          <label key={m.value} className="cursor-pointer select-none">
            <input type="checkbox" value={m.value} {...register} className="peer sr-only" />
            <span className="inline-block rounded-full border border-accent/25 px-4 py-2 text-[.95rem] transition-all duration-300 peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-rose">
              {m.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
