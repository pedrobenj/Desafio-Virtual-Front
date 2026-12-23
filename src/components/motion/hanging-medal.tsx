"use client";

import { motion } from "motion/react";
import { swingVariants } from "@/animations/celebration.animation";
import { Medal } from "@/components/brand/medal";

/** Decorativa: balança presa pela fita. Parada para quem pede menos movimento. */
export function HangingMedal() {
  return (
    <motion.div variants={swingVariants} initial="still" animate="swing" className="origin-top">
      <Medal ilustracao="noite" className="w-full" />
    </motion.div>
  );
}
