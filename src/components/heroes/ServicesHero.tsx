import { pages } from "@config/pages";
import { contact } from "@config/contact";
import { services } from "@config/services";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { IconName } from "@/types";

export function ServicesHero() {
  const h = pages.services.hero;

  return (
    <PageHero
      eyebrow={h.eyebrow}
      titleLines={h.titleLines}
      body={h.body}
      image={h.image}
      next="white"
      actions={
        <>
          <Button href="/contact/" icon="arrow" variant="primary">
            {contact.ctaLabels.requestService}
          </Button>
          <Button href={contact.phoneHref} variant="outline">
            <Icon name="phone" size={18} />
            {contact.phoneDisplay}
          </Button>
        </>
      }
      footer={
        <nav aria-label="Services">
          <ul className="m-0 grid list-none grid-cols-2 gap-x-4 p-0 sm:grid-cols-4">
            {services.map((s) => (
              <li key={s.id}>
                <a
                  href={`/services/${s.slug}/`}
                  className="flex items-center gap-3 py-2.5 text-sm font-semibold text-navy no-underline transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                >
                  <span className="text-brand">
                    <Icon name={s.icon as IconName} size={20} />
                  </span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      }
    />
  );
}
