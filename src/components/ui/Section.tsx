import { cn } from "@/lib/cn";
import { FadeIn } from "@/components/motion/FadeIn";

type Props = {
  eyebrow?: string;
  title?: string;
  titleItalic?: string;
  centered?: boolean;
  id?: string;
  className?: string;
  children?: React.ReactNode;
};

// Section standard : sur-titre, titre (avec une partie en italique) puis contenu.
export function Section({ eyebrow, title, titleItalic, centered, id, className, children }: Props) {
  return (
    <section id={id} className={cn("mx-auto w-[min(1200px,92vw)] py-20 md:py-28", className)}>
      {(eyebrow || title) && (
        <header className={cn("mb-12", centered && "text-center")}>
          {eyebrow && (
            <FadeIn>
              <p className="eyebrow mb-4">{eyebrow}</p>
            </FadeIn>
          )}
          {title && (
            <FadeIn delay={0.1}>
              <h2 className="text-4xl leading-[1.05] md:text-6xl">
                {title}
                {titleItalic && (
                  <>
                    <br />
                    <em className="text-accent">{titleItalic}</em>
                  </>
                )}
              </h2>
            </FadeIn>
          )}
        </header>
      )}
      {children}
    </section>
  );
}
