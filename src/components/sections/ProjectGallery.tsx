"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { ResolvedImage } from "@/types";
import { Picture } from "@/components/ui/Picture";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */
export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  /** Result of getImage(): { src, alt, ready }. Never pass it as a src string. */
  image: ResolvedImage;
};

type Props = {
  items: GalleryItem[];
  /** Only used by variant="grid". Falls back to the categories found in items. */
  categories?: string[];
  showDemo?: boolean;
  /**
   * "grid"   : filter chips + card grid (Projects page)
   * "expand" : expanding panels, no filter (Home preview)
   * Both open the same lightbox.
   */
  variant?: "grid" | "expand";
};

const EASE = "ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none";

/* ------------------------------------------------------------------ */
/* Lightbox                                                            */
/* ------------------------------------------------------------------ */
function LightboxImage({ image, alt }: { image: ResolvedImage; alt: string }) {
  const [loaded, setLoaded] = useState(false);

  if (!image.ready) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 rounded-brand bg-linear-to-br from-navy to-brand/60"
      />
    );
  }

  return (
    <Image
      src={image.src}
      alt={alt}
      fill
      priority
      sizes="100vw"
      onLoad={() => setLoaded(true)}
      className={`object-contain transition-opacity duration-500 ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}

function Chevron({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={`h-5 w-5 ${flip ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7.5 4.5 13 10l-5.5 5.5" />
    </svg>
  );
}

function Lightbox({
  items,
  index,
  onIndex,
  onClose,
  showDemo,
}: {
  items: GalleryItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  showDemo?: boolean;
}) {
  const item = items[index];
  const [shown, setShown] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (d: number) => onIndex((index + d + items.length) % items.length),
    [index, items.length, onIndex],
  );

  const requestClose = useCallback(() => {
    setShown(false);
    window.setTimeout(onClose, 250);
  }, [onClose]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return requestClose();
      if (e.key === "ArrowLeft") return go(-1);
      if (e.key === "ArrowRight") return go(1);
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>(
          "button, [href], [tabindex]:not([tabindex='-1'])",
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, requestClose]);

  const btn =
    "flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent";

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
      className={`fixed inset-0 z-[100] flex flex-col bg-[#07121f]/95 backdrop-blur-md transition-opacity duration-300 ${
        shown ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6 sm:py-4">
        <p className="mb-0 text-sm text-white/70">
          {index + 1} / {items.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={requestClose}
          aria-label="Close"
          className={btn}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M5 5l10 10M15 5L5 15" />
          </svg>
        </button>
      </div>

      <div
        className="relative min-h-0 flex-1 px-4 sm:px-20"
        onClick={(e) => {
          if (e.target === e.currentTarget) requestClose();
        }}
      >
        <div className="relative h-full w-full" key={item.id}>
          <LightboxImage image={item.image} alt={item.title} />
        </div>

        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous project"
              className={`${btn} absolute left-3 top-1/2 -translate-y-1/2 sm:left-5`}
            >
              <Chevron flip />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next project"
              className={`${btn} absolute right-3 top-1/2 -translate-y-1/2 sm:right-5`}
            >
              <Chevron />
            </button>
          </>
        )}
      </div>

      <div className="mx-auto w-full max-w-3xl px-5 pb-6 pt-4 text-white sm:pb-8">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy">
            {item.category}
          </span>
          {showDemo && (
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
              Demo
            </span>
          )}
          <span className="text-sm text-white/65">{item.location}</span>
        </div>
        <h2 className="mb-1.5 font-head text-[1.5rem] font-normal leading-tight text-white sm:text-[1.9rem]">
          {item.title}
        </h2>
        <p className="mb-0 line-clamp-2 text-[.95rem] leading-relaxed text-white/75 sm:line-clamp-none">
          {item.description}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Variant: expanding panels (Home)                                    */
/* ------------------------------------------------------------------ */
function ExpandView({
  items,
  showDemo,
  onZoom,
}: {
  items: GalleryItem[];
  showDemo?: boolean;
  onZoom: (index: number, el: HTMLElement) => void;
}) {
  const [active, setActive] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
  };
  const open = (i: number) => {
    clear();
    setActive(i);
  };
  const openSoon = (i: number) => {
    clear();
    timer.current = setTimeout(() => setActive(i), 110);
  };
  useEffect(() => clear, []);

  return (
    <div className="flex flex-col gap-3 lg:h-[620px] lg:flex-row lg:gap-4">
      {items.map((x, i) => {
        const on = i === active;

        const reveal = (delay: number) => ({
          className: `transition-[opacity,transform] ${
            on ? "duration-700" : "duration-300"
          } ${EASE} ${
            on ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`,
          style: { transitionDelay: on ? `${delay}ms` : "0ms" },
        });
        const loc = reveal(380);
        const ttl = reveal(450);
        const dsc = reveal(560);
        const chip = reveal(380);

        return (
          <article
            key={x.id}
            onMouseEnter={() => openSoon(i)}
            onMouseLeave={clear}
            onClick={(e) => {
              /* closed panel: open it. open panel: view the photo large */
              if (on) onZoom(i, e.currentTarget);
              else open(i);
            }}
            className={`relative isolate transform-gpu overflow-hidden rounded-brand bg-navy-deep transition-[height,flex-grow] duration-[900ms] ${EASE} lg:h-auto lg:min-w-0 ${
              on
                ? "h-[26rem] cursor-zoom-in sm:h-[30rem] lg:flex-[3]"
                : "h-24 cursor-pointer lg:flex-1"
            }`}
          >
            {/* Photo: fixed size layer, panel reveals it like a curtain */}
            <div
              className={`absolute left-1/2 top-1/2 h-[26rem] w-full -translate-x-1/2 -translate-y-1/2 transition-transform duration-[1600ms] ${EASE} sm:h-[30rem] lg:h-[620px] lg:w-[max(62vw,44rem)] ${
                on ? "scale-100" : "scale-[1.12]"
              }`}
            >
              <Picture image={x.image} sizes="(min-width:1024px) 62vw, 100vw" />
            </div>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#07121f]/90 via-[#07121f]/25 to-[#07121f]/10"
            />
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-[#07121f]/45 transition-opacity duration-[900ms] ${EASE} ${
                on ? "opacity-0" : "opacity-100"
              }`}
            />

            {/* Closed: small title, keyboard/tap target */}
            <div
              className={`absolute inset-x-5 bottom-5 z-10 transition-opacity ${EASE} lg:inset-x-6 lg:bottom-6 ${
                on
                  ? "pointer-events-none opacity-0 duration-200"
                  : "opacity-100 delay-300 duration-500"
              }`}
            >
              <button
                type="button"
                aria-expanded={on}
                tabIndex={on ? -1 : 0}
                onFocus={() => open(i)}
                className="text-left font-head text-[1.1rem] font-normal leading-tight text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:text-[1.25rem]"
              >
                {x.title}
              </button>
            </div>

            {/* Open: fixed width so text never re-wraps while growing */}
            <div
              aria-hidden={!on}
              className={`absolute inset-0 z-10 text-white ${
                on ? "" : "pointer-events-none"
              }`}
            >
              <div
                className={`absolute left-5 right-5 top-5 flex items-start justify-between gap-3 lg:left-7 lg:right-auto lg:top-7 lg:w-[calc(max(62vw,44rem)*0.5)] ${chip.className}`}
                style={chip.style}
              >
                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy backdrop-blur-sm">
                  {x.category}
                </span>
                {showDemo && (
                  <span className="rounded-full bg-navy-deep/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    Demo
                  </span>
                )}
              </div>

              <div className="absolute bottom-0 left-0 w-full p-5 lg:w-[34rem] lg:p-7">
                <p
                  className={`mb-1.5 text-sm text-white/75 ${loc.className}`}
                  style={loc.style}
                >
                  {x.location}
                </p>
                <div className={ttl.className} style={ttl.style}>
                  <h3 className="mb-0 font-head text-[1.6rem] font-normal leading-tight text-white sm:text-[2rem] lg:text-[2.4rem]">
                    {x.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className={`mt-4 block h-0.5 w-14 origin-left bg-accent transition-transform ${
                      on ? "duration-1000" : "duration-200"
                    } ${EASE} ${on ? "scale-x-100" : "scale-x-0"}`}
                    style={{ transitionDelay: on ? "620ms" : "0ms" }}
                  />
                </div>
                <p
                  className={`mb-0 mt-3 max-w-lg text-[.95rem] leading-relaxed text-white/80 ${dsc.className}`}
                  style={dsc.style}
                >
                  {x.description}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Variant: filter + grid (Projects page)                              */
/* ------------------------------------------------------------------ */
function GridView({
  list,
  cats,
  category,
  onCategory,
  showDemo,
  onZoom,
}: {
  list: GalleryItem[];
  cats: string[];
  category: string;
  onCategory: (c: string) => void;
  showDemo?: boolean;
  onZoom: (index: number, el: HTMLElement) => void;
}) {
  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2 sm:mb-10">
        {cats.map((c) => {
          const active = c === category;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => onCategory(c)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                active
                  ? "border-navy bg-navy text-white"
                  : "border-ink/15 bg-white text-navy hover:border-navy/50"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {list.map((x, i) => (
          <li key={x.id}>
            <button
              type="button"
              onClick={(e) => onZoom(i, e.currentTarget)}
              aria-label={`View ${x.title}`}
              className="group relative isolate block aspect-[4/3] w-full overflow-hidden rounded-brand bg-navy-deep text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <Picture
                image={x.image}
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                className="transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#07121f]/85 via-[#07121f]/10 to-transparent"
              />
              <span className="absolute left-4 right-4 top-4 flex items-start justify-between gap-3">
                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy">
                  {x.category}
                </span>
                {showDemo && (
                  <span className="rounded-full bg-navy-deep/80 px-3 py-1 text-xs font-semibold text-white">
                    Demo
                  </span>
                )}
              </span>
              <span className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="mb-1 block text-sm text-white/75">
                  {x.location}
                </span>
                <span className="block font-head text-[1.25rem] leading-tight">
                  {x.title}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The one gallery component                                           */
/* ------------------------------------------------------------------ */
export function ProjectGallery({
  items,
  categories,
  showDemo,
  variant = "grid",
}: Props) {
  const cats =
    categories && categories.length
      ? categories
      : ["All", ...Array.from(new Set(items.map((x) => x.category)))];

  const [category, setCategory] = useState(cats[0] ?? "All");
  const [zoom, setZoom] = useState<number | null>(null);
  const lastEl = useRef<HTMLElement | null>(null);

  const list =
    variant === "grid" && category !== "All"
      ? items.filter((x) => x.category === category)
      : items;

  const openZoom = useCallback((i: number, el: HTMLElement) => {
    lastEl.current = el;
    setZoom(i);
  }, []);

  const closeZoom = useCallback(() => {
    setZoom(null);
    lastEl.current?.focus?.();
  }, []);

  return (
    <>
      {variant === "expand" ? (
        <ExpandView items={list} showDemo={showDemo} onZoom={openZoom} />
      ) : (
        <GridView
          list={list}
          cats={cats}
          category={category}
          onCategory={setCategory}
          showDemo={showDemo}
          onZoom={openZoom}
        />
      )}

      {zoom !== null && list[zoom] && (
        <Lightbox
          items={list}
          index={zoom}
          onIndex={setZoom}
          onClose={closeZoom}
          showDemo={showDemo}
        />
      )}
    </>
  );
}

/* Old name kept so any leftover `ProjectsGallery` import still resolves */
export const ProjectsGallery = ProjectGallery;
