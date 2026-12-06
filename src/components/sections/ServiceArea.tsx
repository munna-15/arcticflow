import { home } from "@config/home";
import { contact } from "@config/contact";
import { serviceAreas } from "@config/service-areas";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ServiceMap } from "./ServiceMap";

function PinIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="h-3.5 w-3.5 flex-none text-accent"
      fill="currentColor"
    >
      <path d="M10 1.5a5.5 5.5 0 0 0-5.5 5.5c0 3.9 4.6 9.6 5.1 10.2a.5.5 0 0 0 .8 0c.5-.6 5.1-6.3 5.1-10.2A5.5 5.5 0 0 0 10 1.5Zm0 7.6a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2Z" />
    </svg>
  );
}

export function ServiceArea() {
  const a = home.area;
  const regionCount = serviceAreas.regions.length;
  const cityCount = serviceAreas.regions.reduce(
    (n, r) => n + r.cities.length,
    0,
  );

  return (
    <section id="service-area" aria-labelledby="sa-h" className="section-y">
      <div className="container-x">
        {/*
          Top row: [heading + stats + call banner] | [map]   (same height)
          Below:   region cards side by side, full width.
          Mobile order: heading -> map -> stats/banner -> regions.
        */}
        <div className="grid gap-y-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-x-16 xl:gap-x-20">
          {/* Heading */}
          <div className="lg:col-start-1 lg:row-start-1 lg:self-start">
            <SectionHeading eyebrow={a.eyebrow} title={a.title} id="sa-h" />
            <Reveal delay={0.1}>
              <p className="mb-0 max-w-lg text-base text-ink/75 sm:text-xl">
                {serviceAreas.intro}
              </p>
            </Reveal>
          </div>

          {/* Map: fixed height, spans both left rows so both sides match */}
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="relative h-[320px] overflow-hidden rounded-brand border border-ink/10 bg-mist shadow-[0_24px_50px_-28px_rgba(7,18,31,.4)] sm:h-[420px] lg:h-[480px]">
              <div className="absolute inset-0 [&>*]:h-full [&>*]:min-h-0 [&>*]:w-full [&_iframe]:h-full [&_iframe]:w-full">
                <ServiceMap />
              </div>
            </div>
          </div>

          {/* Stats + call banner, pinned to the bottom of the left column */}
          <Reveal className="lg:col-start-1 lg:row-start-2 lg:self-end">
            <dl className="m-0 mb-5 flex gap-8 border-t border-ink/10 pt-6">
              <div>
                <dt className="sr-only">Cities served</dt>
                <dd className="m-0 flex items-baseline gap-2">
                  <span className="font-head text-4xl font-light leading-none text-brand">
                    {cityCount}
                  </span>
                  <span className="text-sm text-ink/65">cities served</span>
                </dd>
              </div>
              {regionCount > 1 && (
                <div>
                  <dt className="sr-only">Regions</dt>
                  <dd className="m-0 flex items-baseline gap-2">
                    <span className="font-head text-4xl font-light leading-none text-brand">
                      {regionCount}
                    </span>
                    <span className="text-sm text-ink/65">regions</span>
                  </dd>
                </div>
              )}
            </dl>

            <div className="flex flex-col gap-4 rounded-brand bg-navy-deep p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="mb-1 font-head text-[1.15rem] leading-snug">
                  Not sure we cover your address?
                </p>
                <p className="mb-0 text-sm text-white/70">
                  Call or send a request and we will confirm.
                </p>
              </div>
              <Button
                href={contact.phoneHref}
                variant="ghost"
                size="sm"
                className="w-full sm:w-auto"
              >
                <Icon name="phone" size={18} />
                {contact.phoneDisplay}
              </Button>
            </div>
          </Reveal>

          {/* Regions: full-width row of cards */}
          <Stagger className="grid gap-4 md:grid-cols-2 md:[&>*:last-child:nth-child(odd)]:col-span-2 lg:col-span-2 lg:row-start-3 lg:mt-4">
            {serviceAreas.regions.map((r, i) => (
              <StaggerItem
                key={i}
                className="rounded-brand border border-ink/10 bg-white p-5 sm:p-6"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="mb-0 font-head text-[1.2rem] font-normal leading-snug text-navy">
                    {r.coverage}
                  </h3>
                  <span className="rounded-md bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">
                    {r.stateCode}
                  </span>
                </div>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {r.cities.map((c) => (
                    <li
                      key={c}
                      className="inline-flex items-center gap-1.5 rounded-full bg-navy/5 px-3.5 py-1.5 text-sm font-medium text-navy"
                    >
                      <PinIcon />
                      {c}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {serviceAreas.note && (
          <p className="mb-0 mt-6 text-sm text-ink/60">{serviceAreas.note}</p>
        )}
      </div>
    </section>
  );
}
