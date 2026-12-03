import { site } from "./site";

export const hero = {
  eyebrow: "10 · 01 · le plus beau jour de l'année",
  title: ["Joyeux", "anniversaire,"],
  subtitle:
    "Aujourd'hui, le monde fête quelqu'un de rare. Alors j'ai construit un petit coin d'internet, rien que pour toi.",
  cta: { label: "Découvre ton chapitre", to: "/toi" },
};

/** Les 3 polaroïds du haut (photos dans public/photos) */
export const polaroids = [
  { src: "photos/hero-1.jpg", caption: "toi ♡" },
  { src: "photos/hero-2.jpg", caption: "nous" },
  { src: "photos/hero-3.jpg", caption: "mon sourire préféré" },
];

export const marqueeItems = [
  "joyeux anniversaire",
  "ma chérie",
  "10 janvier",
  "mon cœur",
  `${site.herName}`,
  "ma préférée",
];

/** Les cartes « chapitres » qui mènent vers les autres pages */
export const chapters = [
  { num: "01", to: "/toi", title: "Toi", text: "Ta gentillesse, ton rire… et ton petit côté sévère." },
  { num: "02", to: "/nous", title: "Nous", text: "Quelques moments que je garde précieusement." },
  { num: "03", to: "/invitation", title: "L'invitation", text: "Une question importante t'attend." },
];
