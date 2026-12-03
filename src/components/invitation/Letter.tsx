import { forwardRef } from "react";
import { cn } from "@/lib/cn";
import { tokenize, type LetterBlock } from "./letter";

// La feuille de papier. Chaque mot est un <span data-w> masqué au départ :
// LetterOverlay les dévoile un par un de gauche à droite (effet « écriture »).
export const Letter = forwardRef<HTMLDivElement, { blocks: LetterBlock[]; written?: boolean }>(function Letter({ blocks, written }, ref) {
  const today = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div ref={ref} data-paper className="paper-lines relative rounded-[3px] px-[clamp(1.5rem,5vw,3.2rem)] pt-[clamp(1.8rem,5vw,3.2rem)] pb-12 text-[#2a1640] shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]">
      <p className="mb-4 text-right font-hand text-xl font-semibold text-[#6b4a55]">{today}</p>
      <div className="font-hand text-[clamp(1.35rem,3.6vw,1.65rem)] leading-[38px]">
        {blocks.map((b, i) => (
          <p
            key={i}
            className={cn(
              "mb-1",
              b.kind === "greet" && "font-script text-4xl leading-[1.6] text-[#6e1634]",
              b.kind === "sign" && "mt-3 text-right font-script text-3xl text-[#6e1634]",
            )}
          >
            {tokenize(b.text).map((t, j) => (
              <span key={j}>
                {t.spaceBefore && " "}
                <span data-w className="inline-block whitespace-pre" style={written ? undefined : { clipPath: "inset(0 100% 0 0)" }}>
                  {t.strong ? <strong className="font-semibold text-[#6e1634]">{t.word}</strong> : t.word}
                </span>
              </span>
            ))}
          </p>
        ))}
      </div>
      {/* tampon « accepté » + plis, révélés à l'envoi */}
      <div data-stamp className="absolute right-6 bottom-5 grid h-14 w-14 -rotate-12 scale-0 place-items-center rounded-full border-2 border-dashed border-[#6e1634]/40 text-2xl text-[#6e1634]/60 opacity-0">
        ♥
      </div>
      <div data-fold className="pointer-events-none absolute inset-0 opacity-0">
        <i className="absolute inset-x-0 top-1/3 h-0.5 bg-[linear-gradient(90deg,transparent,rgba(74,13,34,.18),transparent)]" />
        <i className="absolute inset-x-0 top-2/3 h-0.5 bg-[linear-gradient(90deg,transparent,rgba(74,13,34,.18),transparent)]" />
      </div>
    </div>
  );
});
