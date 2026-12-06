"use client";

import * as m from "motion/react-m";
import { useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { VIEWPORT } from "@/lib/motion";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

const DURATION = 0.8;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();

  const variants: Variants = {
    hidden: {
      opacity: 0,
      y: reduce ? 0 : y,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0.15 : DURATION,
        ease: SMOOTH_EASE,
        delay: reduce ? 0 : delay,
      },
    },
  };

  const trigger = immediate
    ? ({ animate: "visible" } as const)
    : ({ whileInView: "visible", viewport: VIEWPORT } as const);

  return (
    <m.div
      data-reveal
      className={className}
      variants={variants}
      initial="hidden"
      {...trigger}
      style={{
        willChange: "transform, opacity",
      }}
    >
      {children}
    </m.div>
  );
}
