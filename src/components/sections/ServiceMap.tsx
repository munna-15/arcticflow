import { serviceMap } from "@config/service-map";
import { serviceAreas } from "@config/service-areas";
import { buildDottedMap } from "@/lib/dotted-map";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Icon } from "@/components/ui/Icon";

export function ServiceMap() {
  const m = buildDottedMap({
    focusStates: serviceMap.focusStates,
    markers: serviceMap.markers,
  });
  const names = m.markers.map((x) => x.name).join(", ");
  const [primary, extended] = serviceAreas.regions;
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(serviceMap.mapsQuery)}`;

  return (
    <figure className="m-0">
      <ImageReveal direction="right" className="rounded-brand bg-navy">
        <div className="relative">
          <svg
            viewBox={`0 0 ${m.width} ${m.height}`}
            role="img"
            aria-label={`Dotted map of ${serviceMap.focusStates.join(", ")} showing service area cities: ${names}`}
            className="block h-auto w-full"
          >
            <path
              d={m.basePath}
              fill="none"
              stroke="rgba(255,255,255,.13)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d={m.focusPath}
              fill="none"
              stroke="rgba(207,226,246,.6)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {m.markers.map((k) => (
              <g key={k.name}>
                <title>{k.name}</title>
                {k.label && (
                  <circle
                    cx={k.x}
                    cy={k.y}
                    r="9"
                    className="origin-center animate-ping fill-accent/40 [transform-box:fill-box]"
                  />
                )}
                {k.tier === "primary" ? (
                  <circle
                    cx={k.x}
                    cy={k.y}
                    r="3.6"
                    fill="var(--c-accent)"
                    stroke="#fff"
                    strokeWidth="1"
                  />
                ) : (
                  <circle
                    cx={k.x}
                    cy={k.y}
                    r="3.2"
                    fill="var(--c-navy)"
                    stroke="var(--c-accent)"
                    strokeWidth="1.6"
                  />
                )}
              </g>
            ))}
          </svg>

          {m.markers
            .filter((k) => k.label)
            .map((k) => (
              <span
                key={k.name}
                aria-hidden="true"
                style={{
                  left: `${(k.x / m.width) * 100}%`,
                  top: `${(k.y / m.height) * 100}%`,
                }}
                className={`pointer-events-none absolute -translate-y-1/2 whitespace-nowrap rounded bg-navy/85 px-1.5 py-0.5 text-[.72rem] font-semibold text-white sm:text-[.8rem] ${
                  k.side === "left" ? "-ml-3 -translate-x-full" : "ml-3"
                }`}
              >
                {k.name}
              </span>
            ))}
        </div>
      </ImageReveal>

      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-ink/70">
        <span className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {primary && (
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full border border-white bg-accent shadow-[0_0_0_1px_var(--c-line)]"
              />
              {primary.coverage}
            </span>
          )}
          {extended && (
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full border-2 border-accent bg-navy"
              />
              {extended.coverage}
            </span>
          )}
        </span>
        <a
          href={mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline inline-flex items-center gap-1.5 pb-0.5 font-semibold text-navy no-underline"
        >
          Open in Google Maps
          <Icon name="arrow" size={15} />
        </a>
      </figcaption>
    </figure>
  );
}
