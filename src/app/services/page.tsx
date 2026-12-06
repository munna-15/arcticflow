import { pageMetadata } from "@/lib/metadata";
import { services } from "@config/services";
import { ServicesHero } from "@/components/heroes/ServicesHero";
import { ServiceSection } from "@/components/sections/ServiceSection";

export const metadata = pageMetadata("services");

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <nav
        aria-label="Jump to a service"
        className="sticky top-[68px] z-20 border-y border-hairline bg-paper/95 backdrop-blur-md"
      >
        <div className="container-x">
          <ul className="flex gap-1 overflow-x-auto overscroll-x-contain py-2 [mask-image:linear-gradient(90deg,transparent,#000_1rem,#000_calc(100%-1rem),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {services.map((s, i) => (
              <li key={s.id} className="flex-none">
                <a
                  href={`#${s.slug}`}
                  className="flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold leading-normal text-navy transition-colors hover:bg-mist"
                >
                  <span className="numeral text-[.8rem] text-accent-dark">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      {services.map((s, i) => (
        <ServiceSection key={s.id} service={s} index={i} />
      ))}
    </>
  );
}
