"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence, useReducedMotion, type Variants } from "motion/react";
import { site } from "@config/site";
import { contact } from "@config/contact";
import { navigation } from "@config/navigation";
import { EASE } from "@/lib/motion";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

const basePath = (h: string) => h.split("#")[0];
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const desktopLink = (active: boolean) =>
  `relative block px-3 py-2.5 text-[.95rem] tracking-wide transition-colors duration-300 hover:text-white ` +
  `after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-500 after:ease-[cubic-bezier(.22,1,.36,1)] hover:after:scale-x-100 ` +
  (active ? "text-white after:scale-x-100" : "text-white/75 after:scale-x-0");

export function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState<string | null>(null);
  const [msub, setMsub] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeAll = useCallback(() => {
    setOpen(false);
    setDd(null);
    setMsub(null);
  }, []);

  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  // One passive, rAF-throttled listener. State only changes when the flag flips.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open) toggleRef.current?.focus();
      closeAll();
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => {
      if (mq.matches) closeAll();
    };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, closeAll]);

  const isActive = (href: string) => {
    const b = basePath(href);
    return b === "/" ? pathname === "/" : pathname.startsWith(b);
  };

  const panelV: Variants = reduce
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.01 } },
        exit: { opacity: 0, transition: { duration: 0.01 } },
      }
    : {
        hidden: { clipPath: "inset(0% 0% 100% 0%)" },
        visible: {
          clipPath: "inset(0% 0% 0% 0%)",
          transition: {
            duration: 0.55,
            ease: EASE,
            staggerChildren: 0.06,
            delayChildren: 0.12,
          },
        },
        exit: {
          clipPath: "inset(0% 0% 100% 0%)",
          transition: { duration: 0.35, ease: EASE },
        },
      };

  const itemV: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.01 : 0.5, ease: EASE },
    },
  };

  return (
    <header
      className={`sticky top-0 z-50 text-white transition-[background-color,box-shadow] duration-500 ${
        open
          ? "bg-navy-deep"
          : scrolled
            ? "bg-navy-deep/90 shadow-[0_1px_0_var(--c-hairline-light),0_14px_32px_-14px_rgba(0,0,0,.55)] backdrop-blur-md"
            : "bg-navy-deep"
      }`}
    >
      <div className="container-x flex min-h-[68px] items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={`${site.name} home`}
          className="flex items-center gap-2.5 text-white no-underline"
          onClick={closeAll}
        >
          <Logo />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.header.map((l) =>
              l.children ? (
                <li
                  key={l.label}
                  className="relative flex items-center"
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setDd(l.label);
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === "mouse") setDd(null);
                  }}
                  onBlur={(e) => {
                    if (
                      !e.currentTarget.contains(e.relatedTarget as Node | null)
                    )
                      setDd(null);
                  }}
                >
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={desktopLink(isActive(l.href))}
                  >
                    {l.label}
                  </Link>
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={dd === l.label}
                    aria-controls={`dd-${slug(l.label)}`}
                    aria-label={`Show ${l.label} menu`}
                    onClick={() => setDd(dd === l.label ? null : l.label)}
                    className="-ml-2 grid h-11 w-8 cursor-pointer place-items-center text-white/70 transition-colors hover:text-white"
                  >
                    <Icon
                      name="chevron"
                      size={16}
                      className={`transition-transform duration-300 ${dd === l.label ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    id={`dd-${slug(l.label)}`}
                    className={`absolute left-0 top-full w-72 pt-3 transition-[opacity,translate,visibility] duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
                      dd === l.label
                        ? "visible translate-y-0 opacity-100"
                        : "invisible translate-y-2 opacity-0"
                    }`}
                  >
                    <ul className="rounded-brand border border-hairline-light bg-navy p-2 shadow-2xl">
                      {l.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={closeAll}
                            className="group/item flex items-center justify-between rounded px-3 py-2.5 text-[.95rem] text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                          >
                            {c.label}
                            <Icon
                              name="arrow"
                              size={15}
                              className="-translate-x-1 text-accent opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={desktopLink(isActive(l.href))}
                  >
                    {l.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={contact.phoneHref}
            aria-label={`Call ${contact.phoneDisplay}`}
            className="flex items-center gap-2 whitespace-nowrap font-semibold text-white no-underline transition-colors hover:text-brand-soft"
          >
            <Icon name="phone" size={18} />
            <span className="hidden xl:inline">{contact.phoneDisplay}</span>
          </a>
          <Button href={navigation.headerCta.href} size="sm" icon="arrow">
            {navigation.headerCta.label}
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          ref={toggleRef}
          type="button"
          aria-controls="mobile-nav"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="relative grid size-12 cursor-pointer place-items-center lg:hidden"
        >
          <span aria-hidden="true" className="relative block h-3.5 w-6">
            <span
              className={`absolute left-0 top-1/2 block h-px w-full bg-current transition-all duration-300 ${
                open ? "translate-y-0 rotate-45" : "-translate-y-[5px]"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 block h-px w-full bg-current transition-all duration-300 ${
                open ? "translate-y-0 -rotate-45" : "translate-y-[4px]"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile panel: only in the DOM while open, so it can never create overflow */}
      <AnimatePresence>
        {open && (
          <m.nav
            key="mobile-panel"
            id="mobile-nav"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain bg-navy-deep lg:hidden"
            variants={panelV}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <ul className="container-x pb-6 pt-2">
              {navigation.header.map((l, i) => (
                <m.li
                  key={l.label}
                  variants={itemV}
                  className="border-b border-hairline-light"
                >
                  <div className="flex items-center">
                    <Link
                      href={l.href}
                      onClick={closeAll}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className={`flex flex-1 items-baseline gap-4 py-4 font-head text-[1.75rem] font-light leading-tight tracking-tight no-underline ${
                        isActive(l.href) ? "text-white" : "text-white/80"
                      }`}
                    >
                      <span className="numeral w-6 flex-none text-sm text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {l.label}
                    </Link>
                    {l.children && (
                      <button
                        type="button"
                        aria-expanded={msub === l.label}
                        aria-controls={`msub-${slug(l.label)}`}
                        aria-label={`Show ${l.label} menu`}
                        onClick={() =>
                          setMsub(msub === l.label ? null : l.label)
                        }
                        className="grid size-12 cursor-pointer place-items-center text-white/80"
                      >
                        <Icon
                          name="chevron"
                          size={20}
                          className={`transition-transform duration-300 ${msub === l.label ? "rotate-180" : ""}`}
                        />
                      </button>
                    )}
                  </div>
                  {l.children && (
                    <AnimatePresence initial={false}>
                      {msub === l.label && (
                        <m.ul
                          key="sub"
                          id={`msub-${slug(l.label)}`}
                          className="overflow-hidden"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: reduce ? 0.01 : 0.4,
                            ease: EASE,
                          }}
                        >
                          {l.children.map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                onClick={closeAll}
                                className="block border-t border-hairline-light py-3 pl-10 text-[1.05rem] text-white/75 no-underline"
                              >
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </m.ul>
                      )}
                    </AnimatePresence>
                  )}
                </m.li>
              ))}
            </ul>

            <m.div
              variants={itemV}
              className="container-x grid gap-4 pb-10 pt-4"
            >
              <p className="eyebrow mb-0 text-brand-soft">
                {contact.emergencyLabel}
              </p>
              <a
                href={contact.phoneHref}
                className="font-head text-[2rem] font-light leading-none tracking-tight text-white no-underline"
              >
                {contact.phoneDisplay}
              </a>
              <Button
                href={navigation.headerCta.href}
                icon="arrow"
                className="w-full"
              >
                {navigation.headerCta.label}
              </Button>
            </m.div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
