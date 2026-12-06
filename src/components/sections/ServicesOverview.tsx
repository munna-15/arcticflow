import Link from "next/link";
import { home } from "@config/home";
import { services } from "@config/services";
import type { IconName } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export function ServicesOverview() {
  const s = home.services;

  return (
    <section id="services" aria-labelledby="svc-h" className="section-y">
      <div className="container-x">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-6 sm:mb-10 lg:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow={s.eyebrow}
              title={s.title}
              id="svc-h"
              index="01"
            />
            <Reveal delay={0.1}>
              <p className="mb-0 max-w-xl text-base text-ink/75 sm:text-xl">
                {s.intro}
              </p>
            </Reveal>
          </div>

          <Reveal className="hidden lg:block">
            <Button href="/services/" variant="outline" icon="arrow">
              View all services
            </Button>
          </Reveal>
        </div>

        {/*
          Mobile: full-width swipe carousel (cards bleed to the screen edge so the
          next card peeks in). Tablet and up: normal grid.
        */}
        <Stagger
          as="ul"
          stagger={0.07}
          className="m-0 mx-[calc(50%-50vw)] flex list-none snap-x snap-mandatory gap-4 overflow-x-auto px-[calc(50vw-50%)] pb-5 [scroll-padding-inline:1.25rem] [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-6 [&::-webkit-scrollbar]:hidden"
        >
          {services.map((x) => (
            <StaggerItem
              as="li"
              key={x.id}
              className="w-[80%] max-w-[21rem] flex-none snap-start sm:h-full sm:w-auto sm:max-w-none"
            >
              <Link
                href={`/services/#${x.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-brand border border-ink/10 bg-white no-underline shadow-[0_1px_2px_rgba(7,18,31,.04)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_18px_40px_-18px_rgba(7,18,31,.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {/* Photo */}
                <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                  <Media
                    name={x.image}
                    sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 80vw"
                    className="absolute inset-0 h-full w-full"
                    imgClassName="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand shadow-md"
                  >
                    <Icon name={x.icon as IconName} size={20} />
                  </span>
                </div>

                {/* Text */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="mb-2 font-head text-[1.25rem] font-normal leading-snug text-navy">
                    {x.title}
                  </h3>
                  <p className="mb-0 text-sm leading-relaxed text-ink/65">
                    {x.short}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-brand">
                    Learn more
                    <Icon
                      name="arrow"
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-4 sm:mt-8 lg:hidden">
          <Button
            href="/services/"
            variant="outline"
            icon="arrow"
            className="w-full sm:w-auto"
          >
            View all services
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
