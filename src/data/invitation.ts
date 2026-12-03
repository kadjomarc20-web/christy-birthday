import { site } from "./site";

export const invitation = {
  eyebrow: "Chapitre 3 — une invitation",
  title: "Me feras-tu l'honneur",
  titleItalic: "d'un rendez-vous ?",
  intro: "Un vrai date, rien que toi et moi, pour fêter ton anniversaire comme il se doit. Remplis ta réponse, je m'occupe du reste.",
  defaults: { name: site.herName, date: site.birthday, time: "19:30", place: "", moods: ["un dîner aux chandelles"], note: "" },
};

/** Les envies proposées (value = texte utilisé dans la lettre) */
export const moods = [
  { value: "un dîner aux chandelles", label: "🕯️ Dîner aux chandelles" },
  { value: "une séance de cinéma", label: "🎬 Cinéma" },
  { value: "une balade au coucher du soleil", label: "🌅 Balade" },
  { value: "un dessert gourmand", label: "🍰 Dessert" },
  { value: "une surprise totale", label: "🎁 Surprise totale" },
];

/** Le bouton « Non » change de texte à chaque tentative */
export const noTexts = ["Non", "Sûre ?", "Vraiment ?", "Réfléchis encore…", "Tu es certaine ?", "Impossible 😌", "Le bouton refuse"];

export const success = {
  kicker: "Demande envoyée avec succès",
  title: "Joyeux anniversaire,",
  sub: "J'ai hâte. Vraiment.",
};
