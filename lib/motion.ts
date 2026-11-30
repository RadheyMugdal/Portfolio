import type { Transition, Variants } from "motion/react";

export const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MOTION_TRANSITION: Transition = {
  duration: 0.42,
  ease: MOTION_EASE,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;

export const revealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: MOTION_TRANSITION,
  },
};

export const staggerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
    },
  },
};
