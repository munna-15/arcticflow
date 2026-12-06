import { about } from "@config/about";
import { home } from "@config/home";
import { contact } from "@config/contact";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { Icon,  } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { IconName } from "@/types";

export function AboutHero() {
  const h = about.hero;
  const points = home.trust.items.slice(0, 4);

  return (
    <PageHero
      eyebrow={h.eyebrow}
      titleLines={h.titleLines}
      body={h.body}
      image="heatingRepair"
      next="white"
      actions={
        <Button href="/contact/" icon="arrow" variant="primary">
          {contact.ctaLabels.requestService}
        </Button>
      }
      /* Mobile only photo card. On md+ the trust points sit in the strip below,
         so no photo ever sits on top of another photo. */
      aside={
        <div className="relative aspect-[4/3] w-full max-w-sm overflow-hidden rounded-brand border-[6px] border-white shadow-xl md:hidden">
          <Media
            name="vehicle"
            sizes="24rem"
            className="relative h-full w-full"
          />
        </div>
      }
      footer={
        <ul className="m-0 grid list-none gap-x-6 gap-y-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p) => (
            <li key={p.title} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Icon name={p.icon as IconName} size={18} />
              </span>
              <div>
                <p className="mb-0.5 text-sm font-semibold text-navy">
                  {p.title}
                </p>
                <p className="mb-0 text-sm leading-snug text-ink/65">
                  {p.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      }
    />
  );
}
