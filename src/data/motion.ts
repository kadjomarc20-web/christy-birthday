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

  /** Changement de page : transition par défaut et durées (couvrir / dévoiler), en secondes.
   *  Transitions disponibles : "heart", "velvet", "columns" (voir components/transitions). */
  pageTransition: {
    default: "heart",
    coverSeconds: 0.8,
    revealSeconds: 1,
  },

  /** Page Photos : rotation 3D des photos au scroll (degrés) et recul au milieu (px) */
  gallery: {
    perspective: 900,
    rotateX: [70, 120],
    rotateY: [-20, 20],
    rotateZ: [-20, 20],
    depth: 60,
  },
} as const;
