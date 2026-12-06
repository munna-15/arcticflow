import { home } from "@config/home";
import { contact } from "@config/contact";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Emphasis } from "@/components/ui/Emphasis";
import { HeadlineReveal } from "@/components/motion/HeadlineReveal";
import { Reveal } from "@/components/motion/Reveal";

export function FinalCta() {
  const f = home.finalCta;
  return (
    <section
      aria-labelledby="fc-h"
      className="relative overflow-hidden border-b border-hairline-light bg-navy-deep text-white"
    >
      <div className="container-x py-[clamp(4rem,10vw,8rem)]">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20">
          <HeadlineReveal
            as="h2"
            id="fc-h"
            className="display-lg mb-0 text-white"
            lines={[<Emphasis key="t" text={f.title} />]}
          />
          <Reveal delay={0.15}>
            <p className="mb-6 text-lg text-white/80">{f.body}</p>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact/" icon="arrow">
                {contact.ctaLabels.requestService}
              </Button>
              <Button href={contact.phoneHref} variant="ghost">
                <Icon name="phone" size={18} />
                {contact.phoneDisplay}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
