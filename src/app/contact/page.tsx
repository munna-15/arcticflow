import { pageMetadata } from "@/lib/metadata";
import { contact } from "@config/contact";
import { serviceAreas } from "@config/service-areas";
import { services } from "@config/services";
import { pages } from "@config/pages";
import { ContactHero } from "@/components/heroes/ContactHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { HoursBlock } from "@/components/sections/HoursBlock";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export const metadata = pageMetadata("contact");

const h3cls =
  "mb-3 font-body text-[.75rem] font-semibold uppercase leading-normal tracking-[.16em] text-brand";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const a = contact.address;
  const c = pages.contact;
  return (
    <>
      <ContactHero />
      <section id="request-form" className="section-y scroll-mt-20">
        <div className="container-x grid gap-14 lg:grid-cols-[1.3fr_.8fr] lg:gap-20">
          <div>
            <Reveal>
              <h2>{c.formTitle}</h2>
              {!contact.formEndpoint && (
                <p
                  role="note"
                  className="flex items-start gap-2.5 rounded-brand border border-[#f3c9a6] bg-[#fff3e8] px-4 py-3 text-[.92rem] text-[#7a3207]"
                >
                  <Icon name="alert" size={18} className="mt-0.5" />
                  {contact.formDemoNotice}
                </p>
              )}
            </Reveal>
            <ContactForm
              services={services.map((s) => ({ slug: s.slug, title: s.title }))}
              defaultService={service}
            />
          </div>

          <aside aria-label="Contact details">
            <Stagger className="grid content-start gap-8 lg:sticky lg:top-28">
              <StaggerItem className="border-t border-ink/25 pt-6">
                <h3 className={h3cls}>Email</h3>
                <p className="mb-0">
                  <a
                    href={`mailto:${contact.email}`}
                    className="link-underline pb-0.5 [overflow-wrap:anywhere]"
                  >
                    {contact.email}
                  </a>
                </p>
              </StaggerItem>
              <StaggerItem className="border-t border-ink/25 pt-6">
                <h3 className={h3cls}>Address</h3>
                <address className="mb-0">
                  {a.street}
                  <br />
                  {a.city}, {a.region} {a.postal}
                </address>
              </StaggerItem>
              <StaggerItem className="border-t border-ink/25 pt-6">
                <HoursBlock />
              </StaggerItem>
              <StaggerItem className="border-t border-ink/25 pt-6">
                <h3 className={h3cls}>Service area</h3>
                <p>
                  {serviceAreas.regions.flatMap((r) => r.cities).join(", ")}.
                </p>
                <p className="mb-0 text-sm text-ink/65">{serviceAreas.note}</p>
              </StaggerItem>
            </Stagger>
          </aside>
        </div>
      </section>
    </>
  );
}
