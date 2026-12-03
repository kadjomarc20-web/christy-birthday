import { site } from "@/data/site";
import { buildAnswerMessage } from "./message";
import type { InviteValues } from "./schema";

// Garde la réponse sur l'appareil et l'envoie par e-mail si Formspree est configuré.
export async function sendAnswer(v: InviteValues) {
  try {
    localStorage.setItem("rdv-reponse", JSON.stringify(v));
  } catch {
    /* stockage indisponible */
  }
  if (!site.formspree) return;
  try {
    await fetch(site.formspree, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...v, moods: v.moods.join(", "), _subject: "💌 Réponse au rendez-vous d'anniversaire", message: buildAnswerMessage(v) }),
    });
  } catch (e) {
    console.warn("Formspree :", e);
  }
}
