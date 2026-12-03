export const quote =
  "Il y a des personnes qui illuminent une pièce en entrant. Toi, tu illumines mes journées entières, même celles où tu fais exprès de me fatiguer.";

export type Quality = { title: string; text: string; tag?: string; highlight?: boolean };

export const qualities: Quality[] = [
  {
    title: "Ta gentillesse",
    text: "Tu as ce cœur immense qui pense aux autres avant toi. La façon dont tu prends soin des gens que tu aimes, sans jamais rien demander en retour… c'est ce qui m'a fait craquer.",
  },
  {
    title: "Tout ce que tu fais pour moi",
    text: "Les messages pour savoir si j'ai mangé, la patience quand je suis têtu, ta présence quand ça ne va pas. Je vois tout, même quand je ne le dis pas assez. Merci.",
  },
  {
    title: "Ton côté « dure avec moi »",
    text: "Oui, je parle de ces moments où tu me cries dessus, où tu fais la sévère… et où je te fatigue juste pour voir apparaître ce petit sourire que tu essaies de cacher. Je ne changerais ça pour rien au monde.",
    tag: "coupable ✋",
    highlight: true,
  },
  {
    title: "Ton rire",
    text: "Mon son préféré. Si je pouvais l'enregistrer et l'écouter en boucle, je le ferais. Alors je passe ma vie à essayer de le provoquer.",
  },
];

export const reasons = [
  "Parce que ton sourire répare mes mauvaises journées.",
  "Parce que tu me comprends même quand je ne dis rien.",
  "Parce que tu es dure avec moi… mais toujours avec amour.",
  "Parce que tu ris à mes blagues nulles (parfois).",
  "Parce que tu prends soin de tout le monde, et surtout de moi.",
  "Parce que ta voix est mon son préféré.",
  "Parce que tu me rends meilleur, sans même essayer.",
  "Parce qu'avec toi, même ne rien faire devient un beau moment.",
  "Parce que tu es belle. Vraiment. Tout le temps.",
  "Parce que tu crois en moi.",
  "Parce que tu es toi, et que c'est largement suffisant.",
  "Et pour mille autres raisons que je te dirai en vrai. ♥",
];
