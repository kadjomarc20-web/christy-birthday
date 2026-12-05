import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { chapters } from "@/data/home";
import { Section } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Tilt } from "@/components/motion/Tilt";
import { GlowBlobs } from "@/components/effects/GlowBlobs";

// Les « chapitres » : chaque carte mène vers une page du site.
export function Chapters() {
  return (
    <div className="relative isolate">
      <GlowBlobs />
      <Section eyebrow="Ton histoire, en trois chapitres" title="Par où veux-tu" titleItalic="commencer ?">
        <Stagger className="grid gap-6 md:grid-cols-3">
          {chapters.map((c) => (
            <StaggerItem key={c.to}>
              <Tilt>
                <Link
                  to={c.to}
                  data-transition={c.transition ?? "columns"}
                  className="group flex h-full flex-col justify-between gap-12 glass rounded-3xl p-8 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-serif text-lg text-gold italic">{c.num}</span>
                    <ArrowUpRight className="text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-4xl text-accent">{c.title}</h3>
                    <p className="leading-relaxed text-muted">{c.text}</p>
                  </div>
                </Link>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
    </div>
  );
}
