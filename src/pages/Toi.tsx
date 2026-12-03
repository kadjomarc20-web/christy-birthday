import { qualities, quote } from "@/data/toi";
import { Section } from "@/components/ui/Section";
import { WordsOnScroll } from "@/components/motion/WordsOnScroll";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Tilt } from "@/components/motion/Tilt";
import { FadeIn } from "@/components/motion/FadeIn";
import { QualityCard } from "@/components/toi/QualityCard";
import { Reasons } from "@/components/toi/Reasons";
import { Button } from "@/components/ui/Button";

export default function Toi() {
  return (
    <>
      <section className="mx-auto w-[min(1200px,92vw)] pt-40 pb-16 text-center">
        <FadeIn onLoad>
          <p className="eyebrow mb-6">Chapitre 1 — toi</p>
        </FadeIn>
        <WordsOnScroll text={quote} className="mx-auto max-w-[22em] font-serif text-[clamp(1.8rem,4.2vw,3.4rem)] leading-tight" />
      </section>

      <Section className="pt-8">
        <Stagger className="grid gap-6 md:grid-cols-2">
          {qualities.map((q, i) => (
            <StaggerItem key={q.title} className={i % 2 ? "md:translate-y-12" : ""}>
              <Tilt>
                <QualityCard quality={q} index={i} />
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <section className="bg-bg-soft py-24 md:py-32">
        <div className="mx-auto w-[min(900px,92vw)] text-center">
          <FadeIn>
            <p className="eyebrow mb-4">Pourquoi toi</p>
            <h2 className="text-4xl md:text-6xl">Clique sur mon cœur</h2>
          </FadeIn>
          <Reasons />
          <div className="mt-12">
            <Button to="/photos" variant="outline">Chapitre suivant : tes photos →</Button>
          </div>
        </div>
      </section>
    </>
  );
}
