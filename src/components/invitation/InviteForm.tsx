import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import { invitation } from "@/data/invitation";
import { burstFrom } from "@/lib/burst";
import { sound } from "@/lib/audio/sound";
import { vibrate } from "@/lib/haptics";
import { Field, inputClass } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { inviteSchema, type InviteValues } from "./schema";
import { MoodChips } from "./MoodChips";
import { RunawayButton } from "./RunawayButton";

// La carte d'invitation : formulaire + bouton « Oui » qui grossit à chaque « Non » esquivé.
export function InviteForm({ onAccept }: { onAccept: (v: InviteValues) => void }) {
  const card = useRef<HTMLDivElement>(null);
  const [yesScale, setYesScale] = useState(1);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InviteValues>({ resolver: zodResolver(inviteSchema), defaultValues: invitation.defaults });

  const submit = (v: InviteValues, e?: React.BaseSyntheticEvent) => {
    const btn = (e?.nativeEvent as SubmitEvent | undefined)?.submitter;
    if (btn) burstFrom(btn, 18);
    sound.play("chime");
    vibrate([30, 40, 30]);
    setTimeout(() => onAccept(v), 350);
  };
  const invalid = () => card.current?.animate([{ transform: "translateX(-8px)" }, { transform: "translateX(6px)" }, { transform: "none" }], { duration: 400 });

  const err = (k: keyof InviteValues) => ({ "aria-invalid": !!errors[k] || undefined, "aria-describedby": errors[k] ? `f-${k}-erreur` : undefined });

  return (
    <div
      ref={card}
      className="relative mx-auto max-w-[720px] rounded-md bg-paper p-[clamp(2rem,6vw,4.5rem)] text-[#2b0a16] shadow-[0_50px_100px_-40px_rgba(0,0,0,.6)] outline outline-1 -outline-offset-[14px] outline-gold [--text:#2b0a16] [--muted:#6b4a55] [--accent:#6e1634] [--on-accent:#fdf6ef] [--line:#ecd6dc] [--surface:#fff]"
    >
      <div className="absolute -top-[34px] left-1/2 grid h-[68px] w-[68px] -translate-x-1/2 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#a3284f,#5d0f28_70%)] font-script text-3xl text-[#f3c7d2] shadow-[0_6px_14px_rgba(0,0,0,.35)]">
        {invitation.defaults.name.charAt(0)}
      </div>

      <p className="eyebrow mb-4 text-center">{invitation.eyebrow}</p>
      <h2 className="mb-4 text-center text-[clamp(2rem,5vw,3.2rem)] leading-tight">
        {invitation.title}
        <br />
        <em className="text-accent">{invitation.titleItalic}</em>
      </h2>
      <p className="mx-auto mb-10 max-w-[30rem] text-center leading-relaxed text-muted">{invitation.intro}</p>

      <form onSubmit={handleSubmit(submit, invalid)} noValidate>
        <Field label="Ton prénom" htmlFor="f-name" error={errors.name?.message}>
          <input id="f-name" className={inputClass} {...register("name")} {...err("name")} />
        </Field>
        <div className="grid gap-x-4 sm:grid-cols-2">
          <Field label="Le jour" htmlFor="f-date" error={errors.date?.message}>
            <input id="f-date" type="date" className={`${inputClass} !font-sans !text-lg`} {...register("date")} {...err("date")} />
          </Field>
          <Field label="Je passe te chercher à" htmlFor="f-time" error={errors.time?.message}>
            <input id="f-time" type="time" className={`${inputClass} !font-sans !text-lg`} {...register("time")} {...err("time")} />
          </Field>
        </div>
        <Field label="Où je passe te prendre ?" htmlFor="f-place" error={errors.place?.message}>
          <input id="f-place" placeholder="Ex : chez toi" className={inputClass} {...register("place")} {...err("place")} />
        </Field>
        <MoodChips register={register("moods")} />
        <Field label={<>Un petit mot pour moi <small className="normal-case tracking-normal text-muted">(facultatif)</small></>} htmlFor="f-note" error={errors.note?.message}>
          <textarea id="f-note" rows={3} placeholder="Dis-moi tout…" className={`${inputClass} resize-y`} {...register("note")} {...err("note")} />
        </Field>

        <div className="mt-8 flex min-h-16 flex-wrap items-center justify-center gap-4">
          <motion.div animate={{ scale: yesScale }} transition={{ type: "spring", stiffness: 300, damping: 12 }}>
            <Button type="submit" size="lg">Oui, j'accepte 💖</Button>
          </motion.div>
          <RunawayButton bounds={card} onFlee={(n) => setYesScale(Math.min(1 + n * 0.07, 1.5))} />
        </div>
      </form>
    </div>
  );
}
