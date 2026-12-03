// Réglages du motion design : on augmente ou on baisse l'intensité ICI.
// Les animations sont réduites automatiquement si le téléphone le demande (MotionProvider).
export const motionSettings = {
  /** Courbe commune : démarre vite, freine en douceur */
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],

  /** Titres : délai entre deux lettres / durée d'une lettre, en secondes */
  letterStagger: 0.035,
  letterDuration: 0.9,

  /** Chargement : durée du dessin du cœur, en secondes */
  loaderDrawSeconds: 3,

  /** Apparition en cascade */
  stagger: 0.12,
  revealDistance: 40,

  /** Inclinaison maximale des cartes au survol, en degrés */
  tiltDegrees: 6,
  /** Force d'attraction des boutons magnétiques */
  magneticStrength: 0.3,

  /** Vitesse du bandeau défilant, en secondes par tour */
  marqueeSeconds: 28,

  /** Lettre : temps max pour « écrire » toute la lettre, en secondes */
  letterWriteSeconds: 11,
} as const;
