import { home } from "@config/home";
import { contact } from "@config/contact";
import type { IconName } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

/* One icon per point, in the same order as home.why.points */
const POINT_ICONS: IconName[] = ["phone", "wrench", "shield", "clipboard"];

export function WhyChoose() {
  const w = home.why;

  return (
    <section aria-labelledby="why-h" className="section-y bg-paper-warm">
      <div className="container-x grid items-center gap-10 sm:gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        {/* Photo + call card */}
        <div className="relative">
          <ImageReveal
            direction="right"
            className="aspect-[4/3] overflow-hidden rounded-brand bg-mist sm:aspect-[16/10] lg:aspect-[4/5]"
            hoverZoom
          >
            <Media
              name="indoor"
              sizes="(min-width:1024px) 45vw, 100vw"
              className="absolute inset-0 h-full w-full"
              imgClassName="h-full w-full object-cover object-center"
            />
          </ImageReveal>

          <a
            href={contact.phoneHref}
            className="absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-brand bg-white p-4 no-underline shadow-[0_18px_40px_-14px_rgba(7,18,31,.35)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-80"
          >
            <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-accent text-white">
              <Icon name="phone" size={20} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-ink/65">
                Talk to a real person
              </span>
              <span className="block font-head text-xl leading-tight text-navy">
                {contact.phoneDisplay}
              </span>
            </span>
          </a>
        </div>

        {/* Content */}
        <div>
          <SectionHeading
            eyebrow={w.eyebrow}
            title={w.title}
            id="why-h"
            index="02"
          />

          <Stagger
            as="ul"
            stagger={0.1}
            className="m-0 grid list-none gap-x-10 gap-y-7 p-0 sm:grid-cols-2 sm:gap-y-9"
          >
            {w.points.map((p, i) => (
              <StaggerItem as="li" key={p.title} className="flex gap-4">
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-white text-brand shadow-[0_1px_2px_rgba(7,18,31,.08)] ring-1 ring-ink/10">
                  <Icon name={POINT_ICONS[i] ?? "clipboard"} size={22} />
                </span>
                <div className="min-w-0">
                  <h3 className="mb-1.5 font-head text-[1.2rem] font-normal leading-snug text-navy sm:text-[1.3rem]">
                    {p.title}
                  </h3>
                  <p className="mb-0 text-[.95rem] leading-relaxed text-ink/70">
                    {p.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-9 grid gap-3 border-t border-ink/10 pt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4 lg:mt-11">
            <Button href="/contact/" icon="arrow" className="w-full sm:w-auto">
              {contact.ctaLabels.requestService}
            </Button>
            <Button
              href="/about/"
              variant="outline"
              className="w-full sm:w-auto"
            >
              More about us
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
