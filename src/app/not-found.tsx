import Link from "next/link";
import { navigation } from "@config/navigation";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { HeadlineReveal } from "@/components/motion/HeadlineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[72dvh] items-center overflow-hidden bg-navy-deep text-white">
      <span
        aria-hidden="true"
        className="numeral pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 select-none text-[clamp(10rem,38vw,30rem)] leading-none text-white/[.05]"
      >
        404
      </span>
      <div className="container-x relative grid gap-12 py-16 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:gap-20 lg:py-24">
        <div>
          <Reveal immediate>
            <p className="eyebrow text-brand-soft">404 · Page not found</p>
          </Reveal>
          <HeadlineReveal
            immediate
            delay={0.1}
            className="display-lg mb-6 text-white"
            lines={["That page", <em key="e">isn&apos;t here.</em>]}
          />
          <Reveal immediate delay={0.5}>
            <p className="max-w-md text-lg text-white/80">
              The link may be out of date or the address mistyped. Let&apos;s
              get you back on track.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/" icon="arrow">
                Go home
              </Button>
              <Button href="/contact/" variant="ghost">
                Request service
              </Button>
            </div>
          </Reveal>
        </div>

        <Stagger
          as="ul"
          immediate
          delay={0.6}
          className="border-t border-hairline-light"
        >
          {navigation.header.map((l, i) => (
            <StaggerItem as="li" key={l.href}>
              <Link
                href={l.href}
                className="group grid grid-cols-[2.25rem_1fr_auto] items-center border-b border-hairline-light py-4 text-white no-underline transition-colors hover:text-brand-soft"
              >
                <span className="numeral text-lg text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-head text-[1.5rem] font-light tracking-tight">
                  {l.label}
                </span>
                <Icon
                  name="arrow"
                  size={18}
                  className="text-accent transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
