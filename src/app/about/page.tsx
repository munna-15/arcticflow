import { pageMetadata } from "@/lib/metadata";
import { about } from "@config/about";
import { pages } from "@config/pages";
import { AboutHero } from "@/components/heroes/AboutHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Media } from "@/components/ui/Media";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export const metadata = pageMetadata("about");

const stmtLabel = "eyebrow mb-5 font-body text-brand leading-normal";
const stmt =
  "mb-0 font-head text-[clamp(1.6rem,1rem+2vw,2.5rem)] font-light leading-[1.15] tracking-tight text-navy";

export default function AboutPage() {
  const a = about;
  const p = pages.about;
  return (
    <>
      <AboutHero />

      <section className="section-y border-t border-hairline">
        <div className="container-x grid gap-8 lg:grid-cols-2 lg:gap-20">
          <SectionHeading eyebrow={p.who} title={a.intro.title} index="01" />
          <Reveal delay={0.1} className="max-w-2xl">
            {a.intro.paragraphs.map((t, i) => (
              <p
                key={t}
                className={
                  i === 0
                    ? "text-[1.4rem] leading-snug text-navy"
                    : "text-[1.1rem] text-ink/80"
                }
              >
                {t}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-paper-warm">
        <div className="container-x grid gap-12 md:grid-cols-2 md:gap-20">
          <Reveal>
            <h2 className={stmtLabel}>{a.mission.title}</h2>
            <p className={stmt}>{a.mission.text}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <h2 className={stmtLabel}>{a.philosophy.title}</h2>
            <p className={stmt}>{a.philosophy.text}</p>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow={p.values.eyebrow}
            title={p.values.title}
            index="02"
          />
          <Stagger
            as="ul"
            className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {a.values.map((v, i) => (
              <StaggerItem
                as="li"
                key={v.title}
                className="border-t border-ink/25 pt-5"
              >
                <span className="numeral text-3xl text-accent-dark">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-1.5 mt-3 font-head text-[1.35rem] font-normal">
                  {v.title}
                </h3>
                <p className="mb-0 text-ink/80">{v.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-y bg-navy text-white">
        <div className="container-x">
          <SectionHeading
            eyebrow={p.process.eyebrow}
            title={a.process.title}
            light
            index="03"
          />
          <Stagger
            as="ol"
            stagger={0.12}
            className="grid gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-5"
          >
            {a.process.steps.map((s, i) => (
              <StaggerItem
                as="li"
                key={s}
                className="border-t border-hairline-light pt-5"
              >
                <span className="numeral block text-[clamp(3rem,5vw,4.5rem)] text-accent">
                  {i + 1}
                </span>
                <p className="mb-0 mt-3 text-[1.1rem] text-white/90">{s}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow={p.team.eyebrow}
            title={a.team.title}
            index="04"
          />
          <Stagger
            as="ul"
            stagger={0.14}
            className="grid gap-10 md:grid-cols-3 md:items-start"
          >
            {a.team.members.map((m, i) => (
              <StaggerItem
                as="li"
                key={m.name}
                className={i === 1 ? "md:mt-14" : ""}
              >
                <Media
                  name={m.image}
                  sizes="(min-width:768px) 30vw, 80vw"
                  className="relative mb-5 aspect-[4/5] rounded-brand"
                />
                <h3 className="mb-0.5 font-head text-[1.5rem] font-normal">
                  {m.name}
                </h3>
                <p className="mb-2 text-[.75rem] font-semibold uppercase tracking-[.14em] text-brand">
                  {m.role}
                </p>
                <p className="mb-0 text-ink/80">{m.bio}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-8 text-sm text-ink/65">{a.team.disclosure}</p>
        </div>
      </section>

      <section className="section-y bg-ivory-deep">
        <div className="container-x grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow={p.expect.eyebrow}
            title={a.expect.title}
            index="05"
          />
          <Stagger as="ul" className="grid">
            {a.expect.items.map((x) => (
              <StaggerItem
                as="li"
                key={x}
                className="flex items-start gap-3 border-t border-ink/20 py-4 font-head text-[1.3rem] font-light leading-snug last:border-b"
              >
                <Icon
                  name="check"
                  size={20}
                  className="mt-1.5 text-accent-dark"
                />
                {x}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
