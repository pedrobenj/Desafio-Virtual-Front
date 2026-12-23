"use client";

import { motion } from "motion/react";
import { medalSpinVariants } from "@/animations/celebration.animation";
import { Medal } from "@/components/brand/medal";
import type { IlustracaoDesafio } from "@/enums/ilustracao.enum";

interface MedalSpinProps {
  ilustracao: IlustracaoDesafio;
  label?: string;
  className?: string;
}

/** A medalha entra girando quando aparece na tela, uma vez. */
export function MedalSpin({ className, ...medal }: MedalSpinProps) {
  return (
    <motion.div variants={medalSpinVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className={className}>
      <Medal {...medal} className="block w-full" />
    </motion.div>
  );
}
