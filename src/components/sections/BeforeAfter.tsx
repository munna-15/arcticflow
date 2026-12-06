"use client";
import { useState } from "react";
import { Picture } from "@/components/ui/Picture";
import { Icon } from "@/components/ui/Icon";
import type { ResolvedImage } from "@/types";

const tag = "absolute top-3 rounded-[3px] bg-navy-deep/85 px-2.5 py-1 text-[.72rem] font-bold uppercase tracking-widest text-white";

export function BeforeAfter({
  before,
  after,
  label,
  demo,
}: {
  before: ResolvedImage;
  after: ResolvedImage;
  label: string;
  demo: boolean;
}) {
  const [v, setV] = useState(50);
  return (
    <figure className="m-0">
      <div className="relative aspect-[4/3] touch-pan-y select-none overflow-hidden rounded-brand has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-accent">
        <Picture image={after} sizes="(min-width:768px) 50vw, 100vw" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
          <Picture image={before} sizes="(min-width:768px) 50vw, 100vw" />
        </div>
        <span className={`${tag} left-3`}>Before</span>
        <span className={`${tag} right-3`}>After</span>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white" style={{ left: `${v}%` }}>
          <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 rotate-90 place-items-center rounded-full bg-white text-navy shadow-lg">
            <Icon name="chevron" size={16} />
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={v}
          onChange={(e) => setV(Number(e.target.value))}
          aria-label={`Before and after comparison: ${label}`}
          className="absolute inset-0 m-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-3 font-semibold">
        {label}
        {demo && (
          <span className="ml-2 rounded-[3px] bg-mist px-2 py-0.5 text-[.7rem] uppercase tracking-wider text-ink/65">Illustrative</span>
        )}
      </figcaption>
    </figure>
  );
}
