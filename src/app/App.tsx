import { useState } from "react";
import { RouterProvider } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { HeartLoader } from "@/components/effects/HeartLoader";
import { router } from "./router";

type Phase = "loading" | "revealing" | "done";

// Au chargement : le cœur se dessine (HeartLoader). Quand il s'ouvre,
// on affiche le site en dessous, qui apparaît à travers le cœur.
export function App() {
  const [phase, setPhase] = useState<Phase>("loading");

  return (
    <ThemeProvider>
      <MotionProvider>
        {phase !== "loading" && <RouterProvider router={router} />}
        {phase !== "done" && <HeartLoader onReveal={() => setPhase("revealing")} onDone={() => setPhase("done")} />}
      </MotionProvider>
    </ThemeProvider>
  );
}
