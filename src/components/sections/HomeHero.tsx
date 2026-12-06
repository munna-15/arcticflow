import { home } from "@config/home";
import { contact } from "@config/contact";
import { hours } from "@config/business-hours";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { Icon } from "@/components/ui/Icon";
import { Emphasis } from "@/components/ui/Emphasis";
import { HeadlineReveal } from "@/components/motion/HeadlineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { IconName } from "@/types";

export function HomeHero() {
  const h = home.hero;
  const trust = home.trust.items;

  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-white">
      {/* Photography */}
      <ImageReveal
        immediate
        delay={0.1}
        direction="up"
        className="absolute inset-0 z-0 h-full w-full"
      >
        <Media
          name="hero"
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full"
          imgClassName="h-full w-full object-cover object-center"
        />
      </ImageReveal>

      {/* Contrast layers: left for text, bottom for the trust bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#07121f]/92 via-[#07121f]/70 to-[#07121f]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#07121f]/85 via-transparent to-transparent"
      />

      {/* Main content */}
      <div className="container-x relative z-10 grid items-center gap-12 pb-16 pt-24 sm:pt-28 lg:min-h-[680px] lg:grid-cols-[1.35fr_.65fr] lg:gap-16 lg:pb-20 lg:pt-32">
        <div className="max-w-2xl">
          <Reveal immediate>
            <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 py-1.5 pl-3 pr-4 text-sm font-medium text-white/90 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {contact.emergencyLabel}
            </p>
          </Reveal>

          <HeadlineReveal
            immediate
            delay={0.15}
            className="display-xl mb-6 text-white"
            lines={h.titleLines.map((line, i) => (
              <Emphasis key={i} text={line} />
            ))}
          />

          <Reveal immediate delay={0.5}>
            <p className="max-w-xl text-base leading-[1.75] text-white/85 sm:text-lg">
              {h.body}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <Button href="/contact/" icon="arrow" variant="primary">
                {contact.ctaLabels.requestService}
              </Button>
              <Button href={contact.phoneHref} variant="ghost">
                <Icon name="phone" size={18} />
                {contact.phoneDisplay}
              </Button>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
              {h.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Live availability card (desktop) */}
        <Reveal immediate delay={0.7} className="hidden lg:block">
          <aside
            aria-label="Emergency service"
            className="rounded-brand border border-white/15 bg-white p-7 text-navy shadow-2xl"
          >
            <p className="mb-2 text-sm font-semibold text-brand">
              Need help right now?
            </p>
            <a
              href={contact.phoneHref}
              className="block font-head text-4xl font-light leading-none tracking-tight text-navy no-underline"
            >
              {contact.phoneDisplay}
            </a>
            <p className="mb-5 mt-3 text-sm leading-relaxed text-ink/70">
              {hours.emergency.headline}
            </p>
            <Button href={contact.phoneHref} variant="primary" icon="arrow">
              Call the emergency line
            </Button>
          </aside>
        </Reveal>
      </div>

      {/* Trust bar: real content from home.trust */}
      <div className="relative z-10 border-t border-white/15 bg-[#07121f]/75 backdrop-blur-md">
        <ul className="container-x grid grid-cols-1 divide-white/10 sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
          {trust.map((t) => (
            <li
              key={t.title}
              className="flex items-start gap-3.5 py-5 sm:px-6 sm:first:pl-0"
            >
              <span className="mt-0.5 text-accent">
                <Icon name={t.icon as IconName} size={22} />
              </span>
              <div>
                <p className="mb-0.5 text-[.95rem] font-semibold text-white">
                  {t.title}
                </p>
                <p className="mb-0 text-sm leading-snug text-white/65">
                  {t.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
