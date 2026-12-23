"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Faixa no topo que avança com a leitura. Some por CSS: o servidor não sabe quem pede menos movimento. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  return <motion.span aria-hidden="true" style={{ scaleX }} className="bg-highlight fixed inset-x-0 top-0 z-40 h-1 origin-left motion-reduce:hidden" />;
}
