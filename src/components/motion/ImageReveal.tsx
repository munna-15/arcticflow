"use client";
import * as m from "motion/react-m";
import { useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { DURATION, EASE, VIEWPORT } from "@/lib/motion";

type Direction = "up" | "down" | "left" | "right";

/** Starting clip for each direction. The image is uncovered toward that direction. */
const HIDDEN_CLIP: Record<Direction, string> = {
  up: "inset(100% 0% 0% 0%)",
  down: "inset(0% 0% 100% 0%)",
  left: "inset(0% 0% 0% 100%)",
  right: "inset(0% 100% 0% 0%)",
};

/**
 * Clip-path wipe plus a slow settle from a slight zoom. Wrap a <Media> in it.
 * Size it with className (for example "aspect-[4/5]") or let the child size it.
 * Use sparingly: heroes and feature images only.
 */
export function ImageReveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
  hoverZoom = false,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  direction?: Direction;
  delay?: number;
  hoverZoom?: boolean;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();

  const outer: Variants = reduce
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.01 } },
      }
    : {
        hidden: { clipPath: HIDDEN_CLIP[direction] },
        visible: {
          clipPath: "inset(0% 0% 0% 0%)",
          transition: { duration: DURATION.slow, ease: EASE, delay },
        },
      };

  const inner: Variants = reduce
    ? { hidden: {}, visible: {} }
    : {
        hidden: { scale: 1.12 },
        visible: {
          scale: 1,
          transition: { duration: 1.4, ease: EASE, delay },
        },
      };

  const trigger = immediate
    ? ({ animate: "visible" } as const)
    : ({ whileInView: "visible", viewport: VIEWPORT } as const);

  return (
    <m.div
      data-reveal
      className={`overflow-hidden ${className}`}
      variants={outer}
      initial="hidden"
      {...trigger}
    >
      <m.div
        data-reveal
        className="h-full w-full"
        variants={inner}
        whileHover={
          hoverZoom && !reduce
            ? { scale: 1.04, transition: { duration: 0.9, ease: EASE } }
            : undefined
        }
      >
        {children}
      </m.div>
    </m.div>
  );
}
