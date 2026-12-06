import { pages } from "@config/pages";
import { contact } from "@config/contact";
import { hours } from "@config/business-hours";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";

/* Goal: call or send a request fast. Emergency line + hours sit on the photo. */
export function ContactHero() {
  const h = pages.contact.hero;

  return (
    <PageHero
      eyebrow={h.eyebrow}
      titleLines={h.titleLines}
      body={h.body}
      image="vehicle"
      next="paper"
      actions={
        <>
          <Button href="#request-form" icon="arrow" variant="primary">
            Send a service request
          </Button>
          <Button href={contact.phoneHref} variant="outline">
            <Icon name="phone" size={18} />
            {contact.phoneDisplay}
          </Button>
        </>
      }
      aside={
        <div className="rounded-brand bg-white/95 p-5 shadow-2xl backdrop-blur-md sm:p-6">
          <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-navy">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {contact.emergencyLabel}
          </p>
          <p className="mb-3 text-sm text-ink/70">{hours.emergency.headline}</p>
          <dl className="m-0 border-t border-ink/10 text-sm">
            {hours.rows.map((r) => (
              <div
                key={r.days}
                className="flex justify-between gap-4 border-b border-ink/10 py-2 last:border-b-0"
              >
                <dt className="text-ink/65">{r.days}</dt>
                <dd className="m-0 text-right font-semibold text-navy">
                  {r.hours}
                </dd>
              </div>
            ))}
          </dl>
          <a
            href={`mailto:${contact.email}`}
            className="mt-3 block text-sm text-brand no-underline [overflow-wrap:anywhere] hover:underline"
          >
            {contact.email}
          </a>
        </div>
      }
    />
  );
}
