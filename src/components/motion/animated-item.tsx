"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface AnimatedItemProps {
  children: ReactNode;
  className?: string;
}

/** Item de lista dentro de `AnimatePresence`: some encolhendo, e os vizinhos deslizam para o lugar. */
export function AnimatedItem({ children, className }: AnimatedItemProps) {
  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2, layout: { duration: 0.28, ease: "easeOut" } }}
      className={className}
    >
      {children}
    </motion.li>
  );
}
