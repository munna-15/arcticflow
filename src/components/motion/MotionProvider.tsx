"use client";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/**
 * Loads Framer Motion's lightweight feature set once and honours the
 * visitor's reduced-motion setting for every animation in the app.
 * Use the `m` components (motion/react-m) inside; `strict` enforces it.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
