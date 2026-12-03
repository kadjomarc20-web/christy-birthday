import { motionSettings } from "@/data/motion";

// Bandeau de texte qui défile en boucle (pure CSS : .marquee dans globals.css).
// Le contenu est doublé pour que la boucle soit invisible.
export function Marquee({ items }: { items: readonly string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-6 pr-6">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-6 whitespace-nowrap">
          <span>{item}</span>
          <span aria-hidden className="text-rose">♥</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="overflow-hidden">
      <div className="marquee flex w-max" style={{ "--marquee-duration": `${motionSettings.marqueeSeconds}s` } as React.CSSProperties}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
