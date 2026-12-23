"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { countdownVariants } from "@/animations/celebration.animation";

interface CountdownProps {
  seconds: number;
}

/** Conta até 1 e fica nele se a resposta atrasar. */
export function Countdown({ seconds }: CountdownProps) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    if (left <= 1) return;
    const timer = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(timer);
  }, [left]);
  return (
    <span className="relative grid size-28 place-items-center">
      <motion.span key={`onda-${left}`} aria-hidden="true" variants={countdownVariants.ring} initial="hidden" animate="visible" className="border-highlight absolute inset-0 rounded-full border-4" />
      <motion.strong key={left} variants={countdownVariants.number} initial="hidden" animate="visible" className="display text-highlight text-[84px] leading-none tabular-nums">
        {left}
      </motion.strong>
    </span>
  );
}
