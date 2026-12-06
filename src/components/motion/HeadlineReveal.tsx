"use client";

import * as m from "motion/react-m";
import { useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { VIEWPORT } from "@/lib/motion";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

const STAGGER = 0.075;
const DURATION = 0.85;

export function HeadlineReveal({
  lines,
  as = "h1",
  id,
  className,
  delay = 0,
  immediate = false,
}: {
  lines: ReactNode[];
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : STAGGER,
        delayChildren: reduce ? 0 : delay,
      },
    },
  };

  const line: Variants = reduce
    ? {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 0.15 },
        },
      }
    : {
        hidden: {
          y: 30,
          opacity: 0,
        },
        visible: {
          y: 0,
          opacity: 1,
          transition: {
            duration: DURATION,
            ease: SMOOTH_EASE,
          },
        },
      };

  const trigger = immediate
    ? ({ animate: "visible" } as const)
    : ({ whileInView: "visible", viewport: VIEWPORT } as const);

  const content = lines.map((item, index) => (
    <span
      key={index}
      className="-mb-[0.12em] -mr-[0.1em] block overflow-hidden pb-[0.12em] pr-[0.1em]"
    >
      <m.span
        data-reveal
        className="block"
        variants={line}
        style={{
          willChange: "transform, opacity",
        }}
      >
        {item}
      </m.span>
    </span>
  ));

  if (as === "h2") {
    return (
      <m.h2
        id={id}
        className={className}
        variants={container}
        initial="hidden"
        {...trigger}
      >
        {content}
      </m.h2>
    );
  }

  return (
    <m.h1
      id={id}
      className={className}
      variants={container}
      initial="hidden"
      {...trigger}
    >
      {content}
    </m.h1>
  );
}
