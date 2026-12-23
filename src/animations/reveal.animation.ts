import type { Variants } from "motion/react";

export const EASE_OUT = [0.2, 0.8, 0.2, 1] as const;

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (order: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: EASE_OUT, delay: order * 0.06 },
  }),
};

export const SPRING = { type: "spring", stiffness: 260, damping: 20 } as const;

export const wordVariants: Variants = {
  hidden: { opacity: 0, y: 36, rotate: 5 },
  visible: (order: number = 0) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { ...SPRING, delay: order * 0.08 },
  }),
};
