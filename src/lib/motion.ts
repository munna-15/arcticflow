/** Shared motion constants. Pure values: safe to import from server or client files. */

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const DURATION = {
  fast: 0.35,
  base: 0.7,
  slow: 1.1,
} as const;

/** Delay between siblings in a staggered group, in seconds. */
export const STAGGER = 0.09;

/**
 * Scroll trigger. amount "some" fires as soon as any part is visible,
 * so tall lists on small screens can never get stuck hidden.
 */
export const VIEWPORT = {
  once: true,
  amount: "some" as const,
  margin: "0px 0px -10% 0px",
};
