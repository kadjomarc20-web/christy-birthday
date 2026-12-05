import { useState } from "react";
import { RouterProvider } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { EntryGate } from "@/components/effects/EntryGate";
import { HeartLoader } from "@/components/effects/HeartLoader";
import { sound } from "@/lib/audio/sound";
import { router } from "./router";

type Phase = "gate" | "loading" | "revealing" | "done";

// 1. Écran d'entrée (avec ou sans le son)
// 2. Le cœur se dessine (HeartLoader). Quand il s'ouvre, on affiche le site en dessous,
//    qui apparaît à travers le cœur.
export function App() {
  const [phase, setPhase] = useState<Phase>("gate");

  return (
    <ThemeProvider>
      <MotionProvider>
        {(phase === "revealing" || phase === "done") && <RouterProvider router={router} />}
        {phase !== "gate" && phase !== "done" && (
          <HeartLoader
            onReveal={() => {
              sound.play("chime");
              setPhase("revealing");
            }}
            onDone={() => setPhase("done")}
          />
        )}
        {phase === "gate" && <EntryGate onEnter={() => setPhase("loading")} />}
      </MotionProvider>
    </ThemeProvider>
  );
}
