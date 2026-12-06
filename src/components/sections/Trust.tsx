import { home } from "@config/home";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export function Trust() {
  const t = home.trust;
  return (
    <section
      aria-labelledby="trust-h"
      className="border-b border-hairline bg-ivory-deep py-12 md:py-16"
    >
      <div className="container-x">
        <Reveal>
          <h2
            id="trust-h"
            className="mb-8 font-body text-[.75rem] font-semibold uppercase leading-normal tracking-[.16em] text-ink/70"
          >
            {t.heading}
          </h2>
        </Reveal>
        <Stagger
          as="ul"
          className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {t.items.map((i, idx) => (
            <StaggerItem
              as="li"
              key={i.title}
              className="border-t border-ink/25 pt-5"
            >
              <span className="numeral text-3xl text-accent-dark">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-1.5 mt-3 font-head text-[1.35rem] font-normal">
                {i.title}
              </h3>
              <p className="mb-0 text-[.97rem] text-ink/80">{i.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-8 text-sm text-ink/65">{t.note}</p>
      </div>
    </section>
  );
}
