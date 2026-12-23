"use client";

import { AnimatePresence, motion } from "motion/react";
import type { MarcoPercentual } from "@/types/painel.interface";
import { SPRING } from "@/animations/reveal.animation";

interface MilestoneStampProps {
  milestone: MarcoPercentual | null;
}

/** Carimbo do marco. Decorativo: o aviso na tela diz o mesmo em texto. */
export function MilestoneStamp({ milestone }: MilestoneStampProps) {
  return (
    <AnimatePresence>
      {milestone && (
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, scale: 2, rotate: -30 }}
          animate={{ opacity: 1, scale: 1, rotate: -10 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={SPRING}
          className="display bg-highlight text-brand-dark absolute top-1/2 left-1/2 -mt-9 -ml-9 grid size-18 place-items-center rounded-full border-4 border-white text-2xl shadow-lg"
        >
          {milestone}%
        </motion.span>
      )}
    </AnimatePresence>
  );
}
