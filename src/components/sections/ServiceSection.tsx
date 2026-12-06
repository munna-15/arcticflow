import { contact } from "@config/contact";
import type { IconName, ServiceConfig } from "@/types";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { FaqList } from "./FaqList";

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
    </svg>
  );
}

export function ServiceSection({
  service: s,
  index: i,
}: {
  service: ServiceConfig;
  index: number;
}) {
  const flip = i % 2 === 1;
  const isEmergency = s.id === "emergency-hvac-service";

  return (
    <section
      id={s.slug}
      aria-labelledby={`${s.id}-h`}
      className={`scroll-mt-20 py-12 sm:py-16 lg:scroll-mt-24 lg:py-28 ${
        flip ? "bg-paper" : "bg-white"
      }`}
    >
      <div className="container-x">
        {/* Photo + main content */}
        <div className="grid items-stretch gap-7 sm:gap-9 lg:grid-cols-12 lg:gap-16">
          {/* Photo */}
          <div className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
            <ImageReveal
              direction={flip ? "left" : "right"}
              className="relative aspect-[16/10] overflow-hidden rounded-brand bg-mist sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[520px]"
              hoverZoom
            >
              <Media
                name={s.image}
                sizes="(min-width:1024px) 42vw, 100vw"
                className="absolute inset-0 h-full w-full"
                imgClassName="h-full w-full object-cover object-center"
              />
              <span
                aria-hidden="true"
                className="absolute left-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand shadow-lg sm:left-4 sm:top-4 sm:h-12 sm:w-12"
              >
                <Icon name={s.icon as IconName} size={22} />
              </span>
            </ImageReveal>
          </div>

          {/* Content */}
          <div className={`min-w-0 lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
            <Reveal>
              <h2
                id={`${s.id}-h`}
                className="mb-3 font-heading text-[clamp(1.85rem,4vw,3.25rem)] font-normal leading-[1.1] tracking-[-.03em] text-navy sm:mb-4"
              >
                {s.title}
              </h2>
              <p className="mb-0 max-w-xl text-base leading-[1.7] text-ink/75 sm:text-lg">
                {s.short}
              </p>
              {/* Longer description: tablet and up only, keeps mobile short */}
              <p className="mb-0 mt-4 hidden max-w-xl text-[.95rem] leading-[1.75] text-ink/60 sm:block">
                {s.description}
              </p>
            </Reveal>

            {/* Benefits */}
            <Reveal className="mt-6 sm:mt-8">
              <ul className="m-0 grid list-none gap-3 p-0">
                {s.benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-[.95rem] text-ink/85 sm:text-base"
                  >
                    <span className="mt-px flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand/10 text-brand">
                      <CheckIcon />
                    </span>
                    <span className="leading-snug">{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Problems: one swipeable row on mobile, wrapped chips from sm up */}
            <Reveal className="mt-6 sm:mt-8">
              <p className="mb-3 text-sm font-semibold text-navy">
                Common signs you need this
              </p>
              <ul className="m-0 flex list-none flex-nowrap gap-2 overflow-x-auto p-0 pb-1 [mask-image:linear-gradient(to_right,#000_88%,transparent)] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:pb-0 sm:[mask-image:none] [&::-webkit-scrollbar]:hidden">
                {s.problems.map((p) => (
                  <li
                    key={p}
                    className="flex-none whitespace-nowrap rounded-full bg-navy/5 px-3.5 py-1.5 text-sm text-ink/75 sm:whitespace-normal"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* CTA: full width on mobile */}
            <Reveal className="mt-7 grid gap-3 sm:mt-9 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
              {isEmergency ? (
                <Button href={contact.phoneHref} className="w-full sm:w-auto">
                  <Icon name="phone" size={18} />
                  {s.cta}
                </Button>
              ) : (
                <>
                  <Button
                    href={`/contact/?service=${s.slug}`}
                    icon="arrow"
                    className="w-full sm:w-auto"
                  >
                    {s.cta}
                  </Button>
                  <Button
                    href={contact.phoneHref}
                    variant="outline"
                    className="w-full sm:w-auto"
                  >
                    <Icon name="phone" size={18} />
                    {contact.phoneDisplay}
                  </Button>
                </>
              )}
            </Reveal>
          </div>
        </div>

        {/* Process: vertical timeline on mobile/tablet, horizontal on desktop */}
        <Reveal className="mt-12 sm:mt-14 lg:mt-20">
          <div
            className={`rounded-brand border border-ink/10 p-5 sm:p-8 lg:p-10 ${
              flip ? "bg-white" : "bg-paper"
            }`}
          >
            <h3 className="mb-6 font-heading text-2xl font-normal tracking-[-.02em] text-navy sm:mb-8 sm:text-3xl">
              How it works
            </h3>

            <ol className="m-0 grid list-none p-0 lg:grid-cols-4 lg:gap-6">
              {s.process.map((step, index) => (
                <li
                  key={`${s.id}-step-${index}`}
                  className="relative flex items-start gap-4 pb-7 last:pb-0 after:absolute after:bottom-0 after:left-5 after:top-11 after:w-px after:bg-ink/15 last:after:hidden lg:block lg:pb-0 lg:pr-4 lg:after:bottom-auto lg:after:left-14 lg:after:right-2 lg:after:top-[1.15rem] lg:after:h-px lg:after:w-auto"
                >
                  <span className="relative z-10 flex h-10 w-10 flex-none items-center justify-center rounded-full bg-navy text-sm font-semibold text-white lg:mb-4">
                    {index + 1}
                  </span>
                  <p className="mb-0 pt-2 text-[.95rem] font-medium leading-snug text-navy lg:max-w-[14rem] lg:pt-0">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        {/* FAQ */}
        {s.faqIds.length > 0 && (
          <Reveal className="mt-12 grid gap-6 sm:mt-14 lg:mt-20 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h3 className="mb-2 font-heading text-2xl font-normal tracking-[-.02em] text-navy sm:mb-3 sm:text-3xl">
                Common questions
              </h3>
              <p className="mb-0 text-[.95rem] leading-relaxed text-ink/65">
                Can&rsquo;t find your answer? Call us on{" "}
                <a
                  href={contact.phoneHref}
                  className="font-semibold text-brand no-underline hover:underline"
                >
                  {contact.phoneDisplay}
                </a>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqList ids={s.faqIds} />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
