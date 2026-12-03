import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { FadeIn } from "@/components/motion/FadeIn";
import { InviteForm } from "@/components/invitation/InviteForm";
import { LetterOverlay } from "@/components/invitation/LetterOverlay";
import type { InviteValues } from "@/components/invitation/schema";

export default function Invitation() {
  const [values, setValues] = useState<InviteValues | null>(null);
  const [replay, setReplay] = useState(0); // change la key → la lettre se réaffiche, déjà écrite

  return (
    <section className="px-4 pt-36 pb-24" style={{ background: "radial-gradient(60% 50% at 50% 0%, rgba(229,143,168,.25), transparent), var(--wine)" }}>
      <FadeIn onLoad delay={0.2}>
        <InviteForm onAccept={(v) => (setReplay(0), setValues(v))} />
      </FadeIn>
      <AnimatePresence>
        {values && (
          <LetterOverlay
            key={replay}
            values={values}
            instant={replay > 0}
            onEdit={() => setValues(null)}
            onReplay={() => setReplay((n) => n + 1)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
