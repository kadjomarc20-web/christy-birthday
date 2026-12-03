export type HerPhoto = { src: string; caption: string };

/** La page « Photos » : rien qu'elle. Photos dans public/photos (photo-1.jpg, photo-2.jpg…) */
export const photos: HerPhoto[] = [
  { src: "photos/photo-1.jpg", caption: "Ton sourire du matin" },
  { src: "photos/photo-2.jpg", caption: "Ce regard-là…" },
  { src: "photos/photo-3.jpg", caption: "Élégante, comme toujours" },
  { src: "photos/photo-4.jpg", caption: "Quand tu fais la sévère" },
  { src: "photos/photo-5.jpg", caption: "Toi, au naturel" },
  { src: "photos/photo-6.jpg", caption: "La reine du jour" },
  { src: "photos/photo-7.jpg", caption: "Mon fond d'écran préféré" },
  { src: "photos/photo-8.jpg", caption: "Et ce rire…" },
];

export const photosIntro = {
  eyebrow: "Chapitre 2 — tes photos",
  title: "Toi,",
  titleItalic: "sous tous les angles",
  outro: "Et chaque année, tu deviens encore plus belle.",
  cta: "Une dernière chose… →",
};
