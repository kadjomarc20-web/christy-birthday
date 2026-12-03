import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-wine py-8 text-center text-sm text-white/60">
      Fait avec beaucoup d'amour (et quelques nuits blanches) · {site.herName} ♥
    </footer>
  );
}
