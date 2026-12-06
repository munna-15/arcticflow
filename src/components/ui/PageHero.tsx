import type { ReactNode } from "react";
import { Media } from "@/components/ui/Media";
import { Emphasis } from "@/components/ui/Emphasis";
import { HeadlineReveal } from "@/components/motion/HeadlineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";

/* Full class names so Tailwind can see them. Add more if needed. */
const NEXT = {
  paper: "bg-paper",
  white: "bg-white",
  "navy-deep": "bg-navy-deep",
} as const;

type PageHeroProps = {
  eyebrow: string;
  titleLines: string[];
  body: string;
  /** Media name, e.g. "heatingRepair" */
  image: string;
  /** Buttons / links under the paragraph */
  actions?: ReactNode;
  /** White info strip under the hero (service links, chips, trust points) */
  footer?: ReactNode;
  /** Card: below the text on mobile, floats at the bottom of the photo on md+ */
  aside?: ReactNode;
  /** Background of the NEXT section. Only used for the mobile diagonal. */
  next?: keyof typeof NEXT;
};

/*
 * md+ (tablet, desktop): light hero. Text on the left, photo panel on the right,
 *   flush to the screen edge with rounded left corners. Straight edges only.
 * Mobile: photo on top with a diagonal bottom edge + accent line, text below,
 *   diagonal transition into the next section.
 */
export function PageHero({
  eyebrow,
  titleLines,
  body,
  image,
  actions,
  footer,
  aside,
  next = "paper",
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-paper">
      <div className="relative">
        {/* Mobile: accent line under the diagonal photo edge */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-0 h-[250px] bg-accent [clip-path:polygon(0_0,100%_0,100%_88%,0_100%)] sm:h-[330px] md:hidden"
        />

        {/* Photo: diagonal block on top (mobile) / floating right panel (md+) */}
        <div className="relative z-0 h-[250px] overflow-hidden [clip-path:polygon(0_0,100%_0,100%_84%,0_96%)] sm:h-[330px] md:absolute md:inset-y-8 md:right-0 md:h-auto md:w-[44%] md:rounded-l-[2.5rem] md:[clip-path:none] lg:inset-y-10 lg:w-[46%] lg:rounded-l-[3rem]">
          <ImageReveal
            immediate
            delay={0.1}
            direction="left"
            className="absolute inset-0 h-full w-full"
          >
            <Media
              name={image}
              priority
              sizes="(min-width:1024px) 46vw, (min-width:768px) 44vw, 100vw"
              className="absolute inset-0 h-full w-full"
              imgClassName="h-full w-full object-cover object-center"
            />
          </ImageReveal>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07121f]/30 via-transparent to-transparent"
          />
        </div>

        {/* Content */}
        <div className="container-x relative z-10 pb-10 pt-8 sm:pt-10 md:grid md:min-h-[540px] md:grid-cols-12 md:items-center md:py-20 lg:min-h-[600px]">
          <div className="md:col-span-6">
            <Reveal immediate>
              <p className="eyebrow mb-5 flex items-center gap-3 text-brand">
                <span aria-hidden="true" className="h-0.5 w-8 bg-accent" />
                {eyebrow}
              </p>
            </Reveal>

            <HeadlineReveal
              immediate
              delay={0.1}
              className="display-lg mb-6 text-navy"
              lines={titleLines.map((line, i) => (
                <Emphasis key={i} text={line} />
              ))}
            />

            <Reveal immediate delay={0.45}>
              <p className="max-w-lg text-base leading-[1.75] text-ink/75 sm:text-lg">
                {body}
              </p>
              {actions && (
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  {actions}
                </div>
              )}
            </Reveal>
          </div>
        </div>

        {/* Aside: in flow on mobile, floats on the photo panel on md+ */}
        {aside && (
          <div className="relative z-10 px-5 pb-10 sm:px-8 md:absolute md:bottom-14 md:right-8 md:w-[calc(44%-4rem)] md:p-0 lg:bottom-16 lg:right-12 lg:w-[calc(46%-6rem)]">
            <Reveal immediate delay={0.6}>
              {aside}
            </Reveal>
          </div>
        )}
      </div>

      {/* Info strip */}
      {footer && (
        <div className="relative z-10 border-t border-ink/10 bg-white">
          <div className="container-x py-5">{footer}</div>
        </div>
      )}

      {/* Mobile only: diagonal into the next section */}
      <div
        aria-hidden="true"
        className={`relative z-10 -mb-px h-10 sm:h-14 md:hidden ${NEXT[next]} [clip-path:polygon(0_100%,100%_0,100%_100%)]`}
      />
    </section>
  );
}
