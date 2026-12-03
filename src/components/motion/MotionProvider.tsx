import { MotionConfig } from "motion/react";

// reducedMotion="user" : si le téléphone demande moins d'animations,
// motion saute les déplacements (seuls les fondus restent).
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
