import { home } from "@config/home";
import { contact } from "@config/contact";
import { hours } from "@config/business-hours";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Emphasis } from "@/components/ui/Emphasis";
import { Reveal } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";

export function Emergency() {
  const e = home.emergency;
  return (
    <section
      aria-labelledby="em-h"
      className="relative overflow-hidden bg-navy-deep text-white"
    >
      <ImageReveal
        direction="left"
        className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2"
      >
        <div className="relative aspect-[16/10] w-full lg:aspect-auto lg:h-full">
          <Media
            name="project6"
            sizes="(min-width:1024px) 50vw, 100vw"
            className="absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(0deg,rgba(7,18,31,.9),rgba(7,18,31,0)_55%)] lg:bg-[linear-gradient(90deg,#07121f,rgba(7,18,31,.25)_45%,rgba(7,18,31,0))]"
          />
        </div>
      </ImageReveal>

      <div className="container-x section-y relative">
        <Reveal className="max-w-xl">
          <p className="eyebrow text-[#ffb487]">
            <Icon name="alert" size={16} />
            {e.eyebrow}
          </p>
          <h2 id="em-h" className="display-lg mb-6 text-white">
            <Emphasis text={e.title} />
          </h2>
          <p className="text-lg text-white/80">{e.body}</p>
          <a
            href={contact.phoneHref}
            className="link-underline mb-7 mt-2 inline-block pb-1 font-head text-[clamp(2rem,1rem+3.4vw,3.25rem)] font-light leading-none tracking-tight text-white no-underline"
          >
            {contact.phoneDisplay}
          </a>
          <div className="flex flex-wrap gap-3">
            <Button href={contact.phoneHref}>
              <Icon name="phone" size={18} />
              Call now
            </Button>
            <Button href="/services/#emergency-hvac-service" variant="ghost">
              Emergency service details
            </Button>
          </div>
          <p className="mb-0 mt-6 text-sm text-white/70">
            {contact.emergencyNote} {hours.emergency.body}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
