import type { Variants } from "framer-motion";

/** Matches framer-motion `viewport` on motion components (not exported as a public type). */
export type InViewViewport = {
  once?: boolean;
  amount?: number | "some" | "all";
  margin?: string;
};

/** Reliable in-view trigger with Lenis / mobile scroll. */
export const inViewViewport: InViewViewport = {
  once: true,
  amount: 0.08,
  margin: "0px 0px -60px 0px",
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export const clipReveal: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0 round 28px)", opacity: 0.6 },
  show: {
    clipPath: "inset(0 0% 0 0 round 28px)",
    opacity: 1,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
};

export const staggerContainer = (delay = 0.08, stagger = 0.12): Variants => ({
  hidden: {},
  show: {
    transition: {
      delayChildren: delay,
      staggerChildren: stagger,
    },
  },
});
