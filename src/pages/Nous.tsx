import { nousIntro } from "@/data/nous";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { MomentsGallery } from "@/components/nous/MomentsGallery";
import { Button } from "@/components/ui/Button";

export default function Nous() {
  return (
    <>
      <Section eyebrow={nousIntro.eyebrow} title={nousIntro.title} titleItalic={nousIntro.titleItalic} className="pt-36 pb-0 md:pt-40 md:pb-0" />
      <MomentsGallery />
      <section className="mx-auto w-[min(900px,92vw)] py-24 text-center">
        <FadeIn>
          <p className="mb-10 font-serif text-3xl italic md:text-4xl">{nousIntro.outro}</p>
          <Button to="/invitation">Une dernière chose… →</Button>
        </FadeIn>
      </section>
    </>
  );
}
