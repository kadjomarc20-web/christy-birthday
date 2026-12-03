import { ArrowDown } from "lucide-react";
import { hero, marqueeItems } from "@/data/home";
import { site } from "@/data/site";
import { TextReveal } from "@/components/motion/TextReveal";
import { FadeIn } from "@/components/motion/FadeIn";
import { Magnetic } from "@/components/motion/Magnetic";
import { Marquee } from "@/components/motion/Marquee";
import { HeartsCanvas } from "@/components/effects/HeartsCanvas";
import { Button } from "@/components/ui/Button";
import { Polaroids } from "./Polaroids";

export function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-bg-soft">
      <HeartsCanvas className="pointer-events-none absolute inset-0 h-full w-full" />
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[20%] blur-2xl"
        style={{
          background:
            "radial-gradient(40% 35% at 75% 40%, color-mix(in oklab, var(--rose) 50%, transparent), transparent 70%), radial-gradient(35% 30% at 15% 80%, color-mix(in oklab, var(--gold) 25%, transparent), transparent 70%)",
        }}
      />

      <div className="relative z-[2] mx-auto grid w-[min(1200px,92vw)] items-center gap-8 pt-28 pb-36 md:grid-cols-[1.1fr_.9fr] md:gap-12">
        <div>
          <FadeIn onLoad delay={0.2}>
            <p className="eyebrow mb-5">{hero.eyebrow}</p>
          </FadeIn>
          <h1 className="text-[clamp(3.2rem,8.5vw,7.6rem)] leading-[1.02] tracking-[-0.035em]">
            {hero.title.map((line, i) => (
              <span key={line} className="block">
                <TextReveal text={line} delay={0.3 + i * 0.25} />
              </span>
            ))}
            <span className="block pl-[.1em] font-script text-[1.15em] leading-[1.1] tracking-normal text-accent">
              <TextReveal text={site.herName} delay={0.9} />
            </span>
          </h1>
          <FadeIn onLoad delay={1.2}>
            <p className="mt-6 mb-8 max-w-[34rem] text-lg leading-relaxed text-muted">{hero.subtitle}</p>
          </FadeIn>
          <FadeIn onLoad delay={1.35}>
            <Magnetic className="inline-block">
              <Button to={hero.cta.to} variant="outline">
                {hero.cta.label} <ArrowDown size={18} className="animate-bounce" />
              </Button>
            </Magnetic>
          </FadeIn>
        </div>
        <div className="order-first md:order-none">
          <Polaroids />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-[3] origin-left translate-y-[30%] -rotate-[1.5deg] bg-wine py-4 font-serif text-xl text-white italic md:text-2xl">
        <Marquee items={marqueeItems} />
      </div>
    </section>
  );
}
