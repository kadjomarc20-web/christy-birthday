import { site } from "@/data/site";
import { formatDate, formatTime, joinFr } from "@/lib/format";
import type { InviteValues } from "./schema";

// Le texte de la lettre. Les passages entre **…** sont mis en valeur.
export type LetterBlock = { kind?: "greet" | "sign"; text: string };

export function letterBlocks(v: InviteValues): LetterBlock[] {
  return [
    { kind: "greet", text: `Ma ${v.name} chérie,` },
    { text: "Tu as dit oui. Je crois que je souris bêtement en lisant ces lignes." },
    { text: `Rendez-vous le **${formatDate(v.date)}**. Je passerai te chercher à **${formatTime(v.time)}**. Point de rendez-vous : **${v.place}**.` },
    {
      text: v.moods.length
        ? `Au programme : **${joinFr(v.moods)}**… et peut-être une ou deux surprises.`
        : "Au programme : une surprise, rien que pour toi.",
    },
    ...(v.note ? [{ text: `Ton petit mot : « ${v.note} »` }] : []),
    { text: "Prépare ton plus beau sourire, je m'occupe de tout le reste." },
    { text: "Joyeux anniversaire, mon cœur. Je t'aime." },
    { kind: "sign", text: `— ${site.signature}` },
  ];
}

// Découpe un paragraphe en mots (pour l'effet « écriture » mot par mot),
// en gardant la ponctuation collée au passage en gras (« 2027. » et pas « 2027 . »).
export type Token = { word: string; strong: boolean; spaceBefore: boolean };

export function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  let prevEndsWithSpace = false;
  text.split("**").forEach((chunk, idx) => {
    const re = /(\s*)(\S+)/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(chunk))) {
      const spaceBefore = tokens.length > 0 && (m[1].length > 0 || (m.index === 0 && prevEndsWithSpace));
      tokens.push({ word: m[2], strong: idx % 2 === 1, spaceBefore });
    }
    if (chunk) prevEndsWithSpace = /\s$/.test(chunk);
  });
  return tokens;
}
