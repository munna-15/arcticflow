import Link from "next/link";
import { site } from "@config/site";
import { contact } from "@config/contact";
import { navigation } from "@config/navigation";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/motion/Reveal";

/** Sets the part of the tagline after the first comma in italic, if there is one. */
function Tagline({ text }: { text: string }) {
  const i = text.indexOf(", ");
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i + 1)} <em className="font-light">{text.slice(i + 2)}</em>
    </>
  );
}

export function Footer() {
  const a = contact.address;
  return (
    <footer className="bg-navy-deep text-white/75">
      <div className="container-x pt-16 md:pt-20">

        <div className="grid gap-10  border-hairline-light py-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="min-w-0">
            <Link
              href="/"
              aria-label={`${site.name} home`}
              className="flex items-center gap-2.5 text-white no-underline"
            >
              <Logo />
            </Link>
            <p className="mt-4 max-w-md">{site.description}</p>
            <div className="mb-4 grid gap-1.5">
              <a
                href={contact.phoneHref}
                className="link-underline inline-flex w-fit items-center gap-2 pb-0.5 hover:text-white"
              >
                <Icon name="phone" size={16} />
                {contact.phoneDisplay}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="link-underline inline-flex w-fit items-center gap-2 pb-0.5 [overflow-wrap:anywhere] hover:text-white"
              >
                <Icon name="mail" size={16} />
                {contact.email}
              </a>
            </div>
            <address>
              {a.street}, {a.city}, {a.region} {a.postal}
            </address>
          </div>
          {navigation.footerGroups.map((g) => (
            <nav key={g.title} aria-label={g.title} className="min-w-0">
              <h2 className="mb-4 font-body text-[.75rem] font-semibold uppercase leading-normal tracking-[.16em] text-white">
                {g.title}
              </h2>
              <ul className="grid gap-2.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="link-underline pb-0.5 transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-hairline-light pb-24 pt-6 text-sm md:pb-6">
          <p className="mb-0">
            &copy; {new Date().getFullYear()} {site.copyrightHolder}. Website
            design by {site.agency.name}.
          </p>
          <p className="mb-0 flex gap-4">
            {navigation.legalLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="link-underline pb-0.5 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
