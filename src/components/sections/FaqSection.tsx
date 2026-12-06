import { home } from "@config/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { FaqList } from "./FaqList";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="fq-h"
      className="section-y bg-paper-warm"
    >
      <div className="container-x grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow={home.faq.eyebrow}
            title={home.faq.title}
            id="fq-h"
          />
        </div>
        <Reveal>
          <FaqList />
        </Reveal>
      </div>
    </section>
  );
}
