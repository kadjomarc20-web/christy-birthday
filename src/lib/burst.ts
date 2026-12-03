import { animate } from "motion";

// Petite explosion de cœurs à une position de l'écran (ex. au clic sur un bouton).
export function burst(x: number, y: number, count = 14) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.textContent = Math.random() < 0.8 ? "♥" : "✦";
    el.className = "pointer-events-none fixed z-[200] text-xl text-accent";
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    document.body.appendChild(el);
    const a = Math.random() * Math.PI * 2;
    const d = 60 + Math.random() * 140;
    animate(
      el,
      {
        x: [0, Math.cos(a) * d],
        y: [0, Math.sin(a) * d - 40],
        scale: [0.4, 0.6 + Math.random()],
        opacity: [1, 0],
        rotate: [0, Math.random() * 90 - 45],
      },
      { duration: 1 + Math.random() * 0.6, ease: "easeOut" },
    ).then(() => el.remove());
  }
}

export const burstFrom = (el: Element, count?: number) => {
  const r = el.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, count);
};
