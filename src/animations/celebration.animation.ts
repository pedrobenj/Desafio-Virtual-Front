import type { Variants } from "motion/react";
import { EASE_OUT } from "./reveal.animation";

export const medalSpinVariants: Variants = {
  hidden: { rotateY: -540, scale: 0.4 },
  visible: { rotateY: 0, scale: 1, transition: { duration: 1.3, ease: [0.15, 0.8, 0.25, 1] } },
};

export const popVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: [0.6, 1.07, 1],
    transition: { duration: 0.45, ease: EASE_OUT, delay },
  }),
};

/** Contagem do sorteio: o número bate e a onda se abre, uma vez por segundo. */
export const countdownVariants = {
  number: {
    hidden: { opacity: 0, scale: 1.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: EASE_OUT } },
  },
  ring: {
    hidden: { opacity: 0.9, scale: 0.6 },
    visible: { opacity: 0, scale: 1.7, transition: { duration: 0.9, ease: EASE_OUT } },
  },
} satisfies Record<string, Variants>;

/** Medalha pendurada: balanço leve e contínuo, girando no topo da fita. */
export const swingVariants: Variants = {
  still: { rotate: 0 },
  swing: { rotate: [0, 4, 0, -4, 0], transition: { duration: 6, ease: "easeInOut", repeat: Infinity } },
};
