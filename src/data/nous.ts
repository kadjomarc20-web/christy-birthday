export type Moment = { src: string; caption: string; date?: string };

/** La galerie de la page « Nous » (photos dans public/photos) */
export const moments: Moment[] = [
  { src: "photos/moment-1.jpg", caption: "Notre premier fou rire", date: "le début" },
  { src: "photos/moment-2.jpg", caption: "Ce jour-là, tu étais rayonnante" },
  { src: "photos/moment-3.jpg", caption: "Toi, tout simplement" },
  { src: "photos/moment-4.jpg", caption: "Mon endroit préféré : à côté de toi" },
  { src: "photos/moment-5.jpg", caption: "Et ce n'est que le début", date: "à suivre…" },
];

export const nousIntro = {
  eyebrow: "Chapitre 2 — nous",
  title: "Quelques moments",
  titleItalic: "que je garde précieusement",
  outro: "Et j'ai hâte de remplir cette galerie avec toi, encore et encore.",
};
