"use client";

import { motion } from "motion/react";
import { EASE_OUT } from "@/animations/reveal.animation";
import { cn } from "@/lib/utils/cn";
import { formatKm } from "@/lib/utils/format";
import type { RankingItem } from "@/types/ranking.interface";

const STYLES: Record<number, string> = {
  1: "h-32 bg-highlight",
  2: "h-24 bg-silver",
  3: "h-16 bg-bronze",
};

interface PodiumStepProps {
  item: RankingItem;
}

export function PodiumStep({ item }: PodiumStepProps) {
  return (
    <div
      className={cn("flex min-w-0 flex-col items-center gap-0.5 text-center", item.posicao === 2 && "col-start-1", item.posicao === 1 && "col-start-2", item.posicao === 3 && "col-start-3", "row-start-1")}
    >
      <strong className="line-clamp-2 w-full text-[15px] leading-tight">{item.nome}</strong>
      <span className="text-lilac mb-1.5 text-[15px]">{formatKm(item.distanciaMetros, 1)}</span>
      <motion.span
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.6, ease: EASE_OUT, delay: (3 - item.posicao) * 0.15 }}
        className={cn("display text-brand-dark block w-full origin-bottom rounded-t-xl pt-2 text-4xl", STYLES[item.posicao])}
      >
        {item.posicao}º
      </motion.span>
    </div>
  );
}
