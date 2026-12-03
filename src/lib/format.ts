// "2027-01-10" -> "dimanche 10 janvier 2027" (sans décalage de fuseau horaire)
export function formatDate(iso: string) {
  const [annee, mois, jour] = iso.split("-").map(Number);
  return new Date(annee, mois - 1, jour).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// "19:30" -> "19h30", "20:00" -> "20h"
export const formatTime = (t: string) => {
  const [h, m] = t.split(":");
  return `${Number(h)}h${m === "00" ? "" : m}`;
};

// ["a","b","c"] -> "a, b et c"
export const joinFr = (arr: string[]) =>
  arr.length < 2 ? arr.join("") : `${arr.slice(0, -1).join(", ")} et ${arr[arr.length - 1]}`;

export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
