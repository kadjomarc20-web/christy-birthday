// Petites vibrations sur téléphone (Android ; l'iPhone ne les autorise pas aux sites web).
export function vibrate(pattern: number | number[]) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  navigator.vibrate?.(pattern);
}
