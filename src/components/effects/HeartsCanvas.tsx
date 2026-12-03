import { useEffect, useRef } from "react";
import { HEART_PATH } from "@/lib/heart";

// Petits cœurs qui montent doucement en arrière-plan (canvas, en pause hors écran).
export function HeartsCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    const path = new Path2D(HEART_PATH);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, raf = 0, visible = true;

    type P = { x: number; y: number; s: number; v: number; ph: number; a: number; c: string };
    const spawn = (y?: number): P => ({
      x: Math.random() * W, y: y ?? H + 30, s: 8 + Math.random() * 22, v: 0.25 + Math.random() * 0.6,
      ph: Math.random() * 6.28, a: 0.15 + Math.random() * 0.35, c: Math.random() < 0.75 ? "229,143,168" : "201,163,92",
    });
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
    };
    resize();
    const parts = Array.from({ length: innerWidth < 700 ? 16 : 30 }, () => spawn(Math.random() * H));

    const tick = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      parts.forEach((p, i) => {
        if (!still) p.y -= p.v;
        ctx.save();
        ctx.translate(p.x + Math.sin(t / 1400 + p.ph) * 18, p.y);
        ctx.rotate(Math.sin(t / 1800 + p.ph) * 0.3);
        ctx.scale(p.s / 100, p.s / 100);
        ctx.translate(-50, -50);
        ctx.fillStyle = `rgba(${p.c},${p.a})`;
        ctx.fill(path);
        ctx.restore();
        if (p.y < -40) parts[i] = spawn();
      });
      if (visible) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(cv);
    addEventListener("resize", resize);
    return () => (cancelAnimationFrame(raf), io.disconnect(), removeEventListener("resize", resize));
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
