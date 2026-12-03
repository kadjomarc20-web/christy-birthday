import type { Quality } from "@/data/toi";
import { cn } from "@/lib/cn";

export function QualityCard({ quality, index }: { quality: Quality; index: number }) {
  const { title, text, tag, highlight } = quality;
  return (
    <article
      className={cn(
        "relative h-full overflow-hidden rounded-3xl border p-8 shadow-[0_30px_60px_-40px_rgba(74,13,34,.35)] md:p-10",
        highlight ? "border-transparent bg-wine text-white" : "border-line bg-surface",
      )}
    >
      <span className="font-serif text-lg text-gold italic">{String(index + 1).padStart(2, "0")}</span>
      <h3 className={cn("mt-2 mb-4 text-3xl", highlight ? "text-[#f4b9c8]" : "text-accent")}>{title}</h3>
      <p className={cn("leading-relaxed", highlight ? "text-white/80" : "text-muted")}>{text}</p>
      {tag && (
        <span className="absolute top-6 right-6 rotate-6 rounded-full bg-[#f4b9c8] px-3 font-hand text-xl font-semibold text-[#4a0d22]">{tag}</span>
      )}
    </article>
  );
}
