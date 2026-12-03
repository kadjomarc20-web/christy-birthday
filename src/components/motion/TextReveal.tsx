import { Fragment } from "react";
import { motion } from "motion/react";
import { motionSettings } from "@/data/motion";

// Titre qui apparaît lettre par lettre, en montant depuis une « fente ».
// Le texte complet reste lisible par les lecteurs d'écran.
export function TextReveal({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  const { letterStagger, letterDuration, ease } = motionSettings;
  let index = 0;

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((word, w) => (
          <Fragment key={w}>
            {/* L'espace reste HORS du inline-block, sinon le navigateur le supprime */}
            {w > 0 && " "}
            {/* nowrap : un mot ne se coupe jamais en deux, même s'il est très large */}
            <span className="inline-block overflow-hidden whitespace-nowrap pb-[0.12em] align-bottom">
              {[...word].map((letter) => {
                const i = index++;
                return (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ y: "115%", rotate: 6 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{ delay: delay + i * letterStagger, duration: letterDuration, ease }}
                  >
                    {letter}
                  </motion.span>
                );
              })}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  );
}
