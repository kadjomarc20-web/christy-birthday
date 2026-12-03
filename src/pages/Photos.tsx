import { photosIntro } from "@/data/photos";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { RotatingGallery } from "@/components/photos/RotatingGallery";
import { Button } from "@/components/ui/Button";

export default function Photos() {
  return (
    <>
      <Section eyebrow={photosIntro.eyebrow} title={photosIntro.title} titleItalic={photosIntro.titleItalic} centered className="pt-36 pb-0 md:pt-40 md:pb-0" />
      <RotatingGallery />
      <section className="mx-auto w-[min(900px,92vw)] pb-24 text-center">
        <FadeIn>
          <p className="mb-10 font-serif text-3xl italic md:text-4xl">{photosIntro.outro}</p>
          <Button to="/invitation" transition="velvet">{photosIntro.cta}</Button>
        </FadeIn>
      </section>
    </>
  );
}
