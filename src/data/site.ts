// ─────────────────────────────────────────────────────────────
//  RÉGLAGES GÉNÉRAUX : c'est ici que tu personnalises le site.
// ─────────────────────────────────────────────────────────────
export const site = {
  herName: "Christy",
  /** Ta signature en bas de la lettre (ex. "Marc") */
  signature: "Ton amoureux",
  /** Date de son anniversaire (AAAA-MM-JJ) */
  birthday: "2027-01-10",

  /** Ton numéro WhatsApp, format international sans + ni espaces (ex. "2250700000000").
   *  Laisse vide pour masquer le bouton WhatsApp. */
  whatsapp: "",
  /** (Optionnel) URL d'un formulaire Formspree pour recevoir sa réponse par e-mail. */
  formspree: "",
  /** (Optionnel) votre chanson, dans public/music (ex. "music/notre-chanson.mp3") */
  music: "",
} as const;

/** Menu. `transition` : la transition jouée en cliquant (voir data/motion.ts) */
export const navLinks: { to: string; label: string; transition?: string }[] = [
  { to: "/", label: "Accueil" },
  { to: "/toi", label: "Toi" },
  { to: "/photos", label: "Photos" },
  { to: "/invitation", label: "Invitation", transition: "velvet" },
];

export const whatsappUrl = (numero: string, message = "") =>
  `https://wa.me/${numero}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
