"use client";
import * as m from "motion/react-m";
import { useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { DURATION, EASE, STAGGER, VIEWPORT } from "@/lib/motion";

/**
 * Parent of a staggered group. Wrap repeated content in <Stagger> and each
 * direct or nested <StaggerItem> reveals in sequence: 1, then 2, then 3...
 * Use as="ul" / "ol" with <StaggerItem as="li"> to keep valid list markup.
 */
export function Stagger({
  children,
  className,
  as = "div",
  stagger = STAGGER,
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
  stagger?: number;
  delay?: number;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : stagger,
        delayChildren: reduce ? 0 : delay,
      },
    },
  };
  const trigger = immediate
    ? ({ animate: "visible" } as const)
    : ({ whileInView: "visible", viewport: VIEWPORT } as const);

  if (as === "ul") {
    return (
      <m.ul
        data-reveal
        className={className}
        variants={variants}
        initial="hidden"
        {...trigger}
      >
        {children}
      </m.ul>
    );
  }
  if (as === "ol") {
    return (
      <m.ol
        data-reveal
        className={className}
        variants={variants}
        initial="hidden"
        {...trigger}
      >
        {children}
      </m.ol>
    );
  }
  return (
    <m.div
      data-reveal
      className={className}
      variants={variants}
      initial="hidden"
      {...trigger}
    >
      {children}
    </m.div>
  );
}

/**
 * One item of a <Stagger> group. Must be rendered inside <Stagger>:
 * it takes its timing from the parent and has no trigger of its own.
 */
export function StaggerItem({
  children,
  className,
  as = "div",
  y = 22,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
  y?: number;
}) {
  const reduce = useReducedMotion();
  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.01 : DURATION.base, ease: EASE },
    },
  };

  if (as === "li") {
    return (
      <m.li data-reveal className={className} variants={variants}>
        {children}
      </m.li>
    );
  }
  return (
    <m.div data-reveal className={className} variants={variants}>
      {children}
    </m.div>
  );
}
