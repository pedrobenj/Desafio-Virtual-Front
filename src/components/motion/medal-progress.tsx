"use client";

import { motion } from "motion/react";
import { useId } from "react";
import { EASE_OUT } from "@/animations/reveal.animation";
import type { IlustracaoDesafio } from "@/enums/ilustracao.enum";
import { MedalArt } from "@/components/brand/medal-art";

interface MedalProgressProps {
  /** 0 a 100: a medalha acende de baixo para cima. */
  percent: number;
  ilustracao: IlustracaoDesafio;
  className?: string;
}

export function MedalProgress({ percent, ilustracao, className }: MedalProgressProps) {
  const id = useId();
  const lit = Math.min(100, Math.max(0, percent));
  return (
    <svg viewBox="0 0 240 246" className={className} role="img" aria-label={`Medalha ${Math.floor(lit)}% acesa`}>
      <defs>
        <clipPath id={`${id}-face`}>
          <circle cx="120" cy="156" r="71" />
        </clipPath>
        <clipPath id={`${id}-lit`}>
          <motion.rect
            x="0"
            y="0"
            width="240"
            height="260"
            initial={{ y: 246 }}
            animate={{ y: 246 - 178 * (lit / 100) }}
            transition={{ duration: 1.2, ease: EASE_OUT }}
          />
        </clipPath>
      </defs>
      <path d="M70 0h42l22 80-32 6z" fill="#2FB8FF" />
      <path d="M170 0h-42l-22 80 32 6z" fill="#1576B8" />
      <circle cx="120" cy="156" r="88" fill="#3A3570" />
      <circle cx="120" cy="153" r="87" fill="#4B4687" />
      <circle cx="120" cy="155" r="75" fill="#2E2960" />
      <path d="M60 196v-30h18v-16h20v22h14v-34h22v28h16v-14h20v44z" fill="#4B4687" />
      <g clipPath={`url(#${id}-lit)`}>
        <MedalArt ilustracao={ilustracao} faceClip={`${id}-face`} />
      </g>
    </svg>
  );
}
