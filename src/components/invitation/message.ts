import { capitalize, formatDate, formatTime, joinFr } from "@/lib/format";
import type { InviteValues } from "./schema";

// Récapitulatif envoyé par WhatsApp / e-mail
export function buildAnswerMessage(v: InviteValues) {
  return [
    "💌 Réponse à ton invitation : OUI !",
    `📅 ${capitalize(formatDate(v.date))}`,
    `🕰️ Tu passes me chercher à ${formatTime(v.time)}`,
    `📍 ${v.place}`,
    v.moods.length ? `✨ Envies : ${joinFr(v.moods)}` : null,
    v.note ? `📝 « ${v.note} »` : null,
    `— ${v.name}`,
  ]
    .filter(Boolean)
    .join("\n");
}
