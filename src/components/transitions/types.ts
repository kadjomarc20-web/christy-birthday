// Contrat commun à toutes les transitions de page (même principe que le kit Interlude de Codrops) :
//  1. cover  : on recouvre la page actuelle
//  2. (le moteur change de page sous la couverture et remonte en haut)
//  3. reveal : on dévoile la nouvelle page
// reveal() construit lui-même son état « tout couvert » : on peut donc l'appeler seul
// (retour arrière du navigateur) sans avoir joué cover() avant.
export type TransitionContext = {
  /** Le calque plein écran où chaque transition dessine ses éléments */
  layer: HTMLDivElement;
  /** Point du clic (centre de l'écran au clavier) */
  origin: { x: number; y: number };
  width: number;
  height: number;
};

export type PageTransition = {
  name: string;
  cover: (ctx: TransitionContext) => Promise<unknown>;
  reveal: (ctx: TransitionContext) => Promise<unknown>;
};
