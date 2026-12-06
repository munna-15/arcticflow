import { home } from "@config/home";
import { contact } from "@config/contact";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Emphasis } from "@/components/ui/Emphasis";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export function Process() {
  const p = home.process;

  return (
    <section
      aria-labelledby="pr-h"
      className="relative isolate overflow-hidden bg-navy-deep py-[clamp(4rem,8vw,7rem)] text-white"
    >
      {/* soft accent glow, top left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_50%_at_0%_0%,rgba(232,96,28,.14),transparent)]"
      />

      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-20">
        {/* Left: heading + actions */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow mb-4 text-brand-soft">{p.eyebrow}</p>
              <h2
                id="pr-h"
                className="mb-5 font-head text-[clamp(2rem,4.2vw,3.4rem)] font-light leading-[1.08] tracking-[-.02em] text-white"
              >
                <Emphasis text={p.title} />
              </h2>
              <p className="mb-8 max-w-md text-base leading-[1.75] text-white/70 sm:text-lg">
                No surprises. You know what is wrong, what it costs and what
                happens next before any work begins.
              </p>

              <div className="grid gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
                <Button
                  href="/contact/"
                  icon="arrow"
                  className="w-full sm:w-auto"
                >
                  {contact.ctaLabels.requestService}
                </Button>
                <Button
                  href={contact.phoneHref}
                  variant="ghost"
                  className="w-full sm:w-auto"
                >
                  <Icon name="phone" size={18} />
                  {contact.phoneDisplay}
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Right: vertical timeline */}
        <Stagger
          as="ol"
          stagger={0.12}
          className="m-0 list-none p-0 lg:col-span-7 lg:pt-3"
        >
          {p.steps.map((s, i) => (
            <StaggerItem
              as="li"
              key={s.title}
              className="relative pb-10 pl-[4.5rem] last:pb-0 sm:pl-24
                before:absolute before:bottom-[-.25rem] before:left-6 before:top-14 before:w-px before:bg-white/15 last:before:hidden sm:before:left-7"
            >
              <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-navy-deep font-head text-lg font-light text-accent sm:h-14 sm:w-14 sm:text-xl">
                {i + 1}
              </span>

              <h3 className="mb-2 pt-2 font-head text-[1.35rem] font-normal leading-snug text-white sm:pt-3 sm:text-[1.6rem]">
                {s.title}
              </h3>
              <p className="mb-0 max-w-lg text-[.95rem] leading-relaxed text-white/70 sm:text-base">
                {s.text}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
