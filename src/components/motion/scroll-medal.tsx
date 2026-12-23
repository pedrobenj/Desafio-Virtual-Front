"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { Medal } from "@/components/brand/medal";
import type { IlustracaoDesafio } from "@/enums/ilustracao.enum";

interface ScrollMedalProps {
  ilustracao: IlustracaoDesafio;
}

/** Medalha pendurada: balança sozinha e ganha impulso quando a página rola. */
export function ScrollMedal({ ilustracao }: ScrollMedalProps) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const push = useTransform(() => (reduced ? 0 : Math.max(-14, Math.min(14, velocity.get() * -0.007))));
  const rotate = useSpring(push, { stiffness: 70, damping: 5, mass: 0.8 });
  return (
    <motion.div style={{ rotate }} className="origin-top">
      <div className="animate-sway origin-top">
        <Medal ilustracao={ilustracao} className="block w-full" />
      </div>
    </motion.div>
  );
}
