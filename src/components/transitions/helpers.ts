import { animate } from "motion";
import { HEART_PATH } from "@/lib/heart";

const SVG_NS = "http://www.w3.org/2000/svg";

/** Crée un élément dans le calque, avec des classes et un style */
export function panel(parent: Element, className: string, style: Partial<CSSStyleDeclaration> = {}) {
  const el = document.createElement("div");
  el.className = className;
  Object.assign(el.style, style);
  parent.append(el);
  return el;
}

/** Un <svg> plein écran, en pixels (1 unité = 1 px) */
export function fullscreenSvg(parent: Element, width: number, height: number) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("class", "absolute inset-0 h-full w-full");
  parent.append(svg);
  return svg;
}

export function svgEl<K extends keyof SVGElementTagNameMap>(parent: Element, tag: K, attrs: Record<string, string | number> = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  parent.append(el);
  return el;
}

/** Un cœur centré sur (0, 0) dans un groupe qu'on déplace et qu'on agrandit */
export function heartGroup(parent: Element, fill: string) {
  const pos = svgEl(parent, "g");
  const scale = svgEl(pos, "g");
  svgEl(scale, "path", { d: HEART_PATH, transform: "translate(-50 -50)", fill });
  return {
    place: (x: number, y: number) => pos.setAttribute("transform", `translate(${x} ${y})`),
    scale: (k: number) => scale.setAttribute("transform", `scale(${k})`),
  };
}

/** Échelle à laquelle le cœur (centré en x, y) recouvre tout l'écran.
 *  Le cercle inscrit du cœur fait ~22 unités de rayon : on vise la distance au coin le plus loin. */
export function heartCoverScale(x: number, y: number, w: number, h: number) {
  const far = Math.max(Math.hypot(x, y), Math.hypot(w - x, y), Math.hypot(x, h - y), Math.hypot(w - x, h - y));
  return far / 20;
}

/** Anime un nombre de `from` à `to` (pour les attributs SVG) */
export function tween(from: number, to: number, duration: number, ease: [number, number, number, number], onUpdate: (v: number) => void, delay = 0) {
  return animate(from, to, { duration, ease, delay, onUpdate });
}

/** Petit cœur rose au centre de l'écran, signature des transitions */
export function centerHeart(parent: Element, color = "#f4b9c8") {
  const el = panel(parent, "absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2");
  el.innerHTML = `<svg viewBox="0 0 100 100" class="h-full w-full"><path d="${HEART_PATH}" fill="${color}"/></svg>`;
  return el;
}
