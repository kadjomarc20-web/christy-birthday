import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useAnimate, type AnimationSequence } from "motion/react";
import { Download, Pencil, Send } from "lucide-react";
import { site, whatsappUrl } from "@/data/site";
import { success } from "@/data/invitation";
import { motionSettings } from "@/data/motion";
import { burstFrom } from "@/lib/burst";
import { lockScroll } from "@/lib/smoothScroll";
import { sound } from "@/lib/audio/sound";
import { vibrate } from "@/lib/haptics";
import { Button } from "@/components/ui/Button";
import { Letter } from "./Letter";
import { Envelope } from "./Envelope";
import { letterBlocks } from "./letter";
import { buildAnswerMessage } from "./message";
import { sendAnswer } from "./sendAnswer";
import type { InviteValues } from "./schema";

type Phase = "writing" | "ready" | "sending" | "sent";
type Props = { values: InviteValues; instant?: boolean; onEdit: () => void; onReplay: () => void };

// Plein écran : la lettre s'écrit → elle peut la télécharger → « Envoyer » :
// pliage, entrée dans l'enveloppe, rabat, sceau, et message de succès.
export function LetterOverlay({ values, instant, onEdit, onReplay }: Props) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const letter = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>(instant ? "ready" : "writing");
  const [downloadLabel, setDownloadLabel] = useState("Télécharger la lettre");
  const writing = useRef<{ complete: () => void } | null>(null);
  const letterY = useRef(0); // position verticale de la lettre une fois dans l'enveloppe
  const blocks = useMemo(() => letterBlocks(values), [values]);

  useEffect(() => {
    lockScroll(true);
    return () => lockScroll(false);
  }, []);

  // 1. Écriture mot par mot
  useEffect(() => {
    if (instant) return;
    const words = [...scope.current.querySelectorAll<HTMLElement>("[data-w]")];
    const chars = words.reduce((n, w) => n + (w.textContent?.length ?? 0), 0);
    const perChar = Math.min(0.045, motionSettings.letterWriteSeconds / chars);
    let t = 1.1; // laisse le temps à la lettre d'apparaître
    const seq: AnimationSequence = words.map((w) => {
      const duration = Math.max(0.08, (w.textContent?.length ?? 1) * perChar);
      const step = [w, { clipPath: "inset(0 0% 0 0)" }, { duration, at: t, ease: "linear" }] as const;
      t += duration * 0.85 + (w.parentElement?.parentElement?.lastElementChild === w.parentElement ? 0.25 : 0);
      return step;
    }) as unknown as AnimationSequence;
    const controls = animate(seq);
    writing.current = controls;
    controls.then(() => {
      // l'écriture est finie : on retire les masques (sinon ils coupent le texte dans l'image téléchargée)
      words.forEach((w) => (w.style.clipPath = "none"));
      setPhase((p) => (p === "writing" ? "ready" : p));
    });
    return () => controls.stop();
  }, [animate, instant, scope]);

  const finishWriting = () => {
    if (phase === "writing") writing.current?.complete();
  };

  const download = async () => {
    finishWriting();
    setDownloadLabel("Préparation…");
    try {
      const { toPng } = await import("html-to-image");
      const a = document.createElement("a");
      a.download = `rendez-vous-${values.name.toLowerCase()}.png`;
      a.href = await toPng(paper.current!, { pixelRatio: 2, backgroundColor: "#fbf3e6" });
      a.click();
      setDownloadLabel("Lettre téléchargée ✓");
    } catch (e) {
      console.error(e);
      setDownloadLabel("Réessayer le téléchargement");
    }
  };

  // 2. Envoi : pliage → enveloppe → rabat → sceau → succès
  const send = async () => {
    finishWriting();
    setPhase("sending");
    void sendAnswer(values);

    const el = letter.current!;
    const root = scope.current;
    const env = root.querySelectorAll<HTMLElement>("[data-env]");
    const flap = root.querySelector<HTMLElement>("[data-flap]")!;
    const seal = root.querySelector<HTMLElement>("[data-seal]")!;
    const back = env[0];

    // Géométrie : taille réelle de la lettre et de l'enveloppe
    const r0 = el.getBoundingClientRect();
    const box = back.getBoundingClientRect();
    const sx = (box.width * 0.86) / r0.width;
    const sy = Math.min(0.34 * sx, (box.height * 0.8) / r0.height);
    const dx = box.left + box.width / 2 - (r0.left + r0.width / 2);
    const aboveY = box.top - (r0.height * sy) / 2 - 30 - (r0.top + r0.height / 2);
    const insideY = box.top + box.height * 0.54 - (r0.top + r0.height / 2);
    const p = { transformPerspective: 900 };
    sound.play("pop");
    setTimeout(() => sound.play("paper"), 750);
    setTimeout(() => sound.play("paper"), 1500);
    const ease = [0.65, 0, 0.35, 1] as const;

    await animate([
      [el.querySelector("[data-stamp]")!, { scale: 1, opacity: 1 }, { duration: 0.5, type: "spring", bounce: 0.5 }],
      // pliage en trois
      [el.querySelector("[data-fold]")!, { opacity: 1 }, { duration: 0.3 }],
      [el, { ...p, rotateX: 35, scaleY: 0.66 }, { duration: 0.5, ease: "easeIn", at: "+0.2" }],
      [el, { rotateX: 0 }, { duration: 0.25, ease: "easeOut" }],
      [el, { rotateX: -35, scaleY: 0.34 }, { duration: 0.5, ease: "easeIn" }],
      [el, { rotateX: 0 }, { duration: 0.25, ease: "easeOut" }],
      // l'enveloppe arrive
      [env, { opacity: [0, 1], y: [140, 0] }, { duration: 0.8, ease: [0.22, 1, 0.36, 1], at: "-0.4" }],
      // la lettre se place au-dessus de l'ouverture… puis glisse dedans
      [el, { x: dx, y: aboveY, scaleX: sx, scaleY: sy }, { duration: 0.9, ease, at: "-0.3" }],
      [el, { y: insideY }, { duration: 0.7, ease: "easeIn" }],
    ]);
    flap.style.zIndex = "5";
    sound.play("paper");
    await animate(flap, { transform: "perspective(800px) rotateX(0deg)" }, { duration: 0.6, ease });
    sound.play("seal");
    vibrate([25, 50, 40]);
    await animate(seal, { opacity: 1, transform: "scale(1)" }, { duration: 0.5, type: "spring", bounce: 0.5 });
    // petit saut de joie (l'enveloppe, le sceau et la lettre bougent ensemble)
    letterY.current = insideY;
    const jump = { duration: 0.7, times: [0, 0.35, 1], ease: "easeOut" as const };
    animate([...env, seal], { y: [0, -24, 0] }, jump);
    await animate(el, { y: [insideY, insideY - 24, insideY] }, jump);
    burstFrom(seal, 26);
    sound.play("chime");
    setPhase("sent");
  };

  // Une fois le message affiché, l'enveloppe descend sous le texte et flotte doucement
  useEffect(() => {
    if (phase !== "sent") return;
    const root = scope.current;
    const msg = root.querySelector<HTMLElement>("[data-success]")!;
    const back = root.querySelector<HTMLElement>("[data-env]")!;
    const envAndSeal = root.querySelectorAll<HTMLElement>("[data-env],[data-seal]");
    // le message finit de monter de 20px : on en tient compte
    const gap = msg.getBoundingClientRect().bottom - 20 + 40 - back.getBoundingClientRect().top;
    if (gap <= 0) return;
    const opts = { duration: 0.9, ease: [0.65, 0, 0.35, 1] } as const;
    animate(envAndSeal, { y: gap }, opts);
    animate(letter.current!, { y: letterY.current + gap }, opts);
  }, [phase, animate, scope]);

  return createPortal(
    <motion.div
      ref={scope}
      initial={{ clipPath: "circle(0% at 50% 100%)" }}
      animate={{ clipPath: "circle(150% at 50% 100%)" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
      data-lenis-prevent
      className="fixed inset-0 z-[80] overflow-hidden bg-[radial-gradient(70%_60%_at_50%_30%,#6e1634,#2b0a16)]"
    >
      <div className={`absolute inset-0 flex flex-col items-center px-4 pt-[4vh] pb-12 ${phase === "sending" || phase === "sent" ? "overflow-hidden" : "overflow-y-auto"}`}>
        <motion.div
          ref={letter}
          onClick={finishWriting}
          initial={instant ? { opacity: 0, y: 60 } : { opacity: 0, y: 80, rotate: -3 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: instant ? 0 : 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-[3] w-[min(560px,100%)] shrink-0"
        >
          <Letter ref={paper} blocks={blocks} written={instant} />
        </motion.div>

        <motion.div
          initial={false}
          animate={phase === "ready" ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          className={`relative z-[3] mt-7 flex flex-wrap items-center justify-center gap-3 ${phase === "ready" ? "" : "pointer-events-none"}`}
        >
          <Button variant="outline-light" onClick={download}>
            <Download size={18} /> {downloadLabel}
          </Button>
          <Button onClick={send} className="!bg-[#f4b9c8] !text-[#4a0d22]">
            <Send size={18} /> Envoyer ma réponse
          </Button>
          <button type="button" onClick={onEdit} className="flex w-full cursor-pointer items-center justify-center gap-1.5 text-sm text-white/60 underline underline-offset-4">
            <Pencil size={14} /> modifier
          </button>
        </motion.div>
      </div>

      <Envelope />

      <motion.div
        data-success
        initial={false}
        animate={phase === "sent" ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`absolute inset-x-0 top-[8vh] z-[7] px-4 text-center text-[#fdf6ef] ${phase === "sent" ? "" : "pointer-events-none"}`}
      >
        <p className="mb-4 text-xs tracking-[.25em] text-[#f4b9c8] uppercase">{success.kicker}</p>
        <h2 className="text-[clamp(2rem,6vw,3.6rem)] leading-tight">
          {success.title}
          <br />
          <span className="font-script text-[1.3em] text-[#f4b9c8]">{values.name}</span>
        </h2>
        <p className="mt-3 mb-6 font-serif italic opacity-80">{success.sub}</p>
        {site.whatsapp && <Button href={whatsappUrl(site.whatsapp, buildAnswerMessage(values))}>Me prévenir sur WhatsApp</Button>}
        <button type="button" onClick={onReplay} className="mx-auto mt-4 block cursor-pointer text-sm text-white/70 underline underline-offset-4">
          revoir la lettre
        </button>
      </motion.div>
    </motion.div>,
    document.body,
  );
}
