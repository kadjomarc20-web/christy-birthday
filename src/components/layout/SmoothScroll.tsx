import { useEffect } from "react";
import { startSmoothScroll, stopSmoothScroll } from "@/lib/smoothScroll";

// Active le défilement fluide (Lenis) tant que le site est affiché.
export function SmoothScroll() {
  useEffect(() => {
    startSmoothScroll();
    return stopSmoothScroll;
  }, []);
  return null;
}
