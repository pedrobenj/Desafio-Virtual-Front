"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { revealVariants } from "@/animations/reveal.animation";

interface RevealProps {
  children: ReactNode;
  order?: number;
  className?: string;
}

export function Reveal({ children, order = 0, className }: RevealProps) {
  return (
    <motion.div variants={revealVariants} custom={order} initial="hidden" animate="visible" className={className}>
      {children}
    </motion.div>
  );
}
