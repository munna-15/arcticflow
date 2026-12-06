import { home } from "@config/home";
import { site } from "@config/site";
import { projects } from "@config/projects";
import { getImage } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { BeforeAfter } from "./BeforeAfter";

export function BeforeAfterSection({
  eyebrow = home.beforeAfter.eyebrow,
  title = home.beforeAfter.title,
  hint = home.beforeAfter.hint,
  warm = false,
}: {
  eyebrow?: string;
  title?: string;
  hint?: string;
  warm?: boolean;
}) {
  const pairs = projects.filter((p) => p.before && p.after);
  if (!pairs.length) return null;
  return (
    <section
      aria-labelledby="ba-h"
      className={`section-y ${warm ? "bg-paper-warm" : ""}`}
    >
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} title={title} id="ba-h" />
        <Reveal delay={0.1}>
          <p className="-mt-3 mb-8 text-ink/65">{hint}</p>
        </Reveal>
        <Stagger className="grid gap-8 md:grid-cols-2" stagger={0.15}>
          {pairs.map((p) => (
            <StaggerItem key={p.id}>
              <BeforeAfter
                before={getImage(p.before!)}
                after={getImage(p.after!)}
                label={p.title}
                demo={site.isDemo}
              />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
