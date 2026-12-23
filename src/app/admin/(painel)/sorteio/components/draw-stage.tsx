"use client";

import { motion } from "motion/react";
import { popVariants } from "@/animations/celebration.animation";
import { Countdown } from "@/components/motion/countdown";
import { NameRoulette } from "@/components/motion/name-roulette";
import { Confetti } from "@/components/motion/confetti";
import { pluralize } from "@/lib/utils/format";
import type { Sorteio } from "@/types/resultado.interface";

interface DrawStageProps {
  sorteio: Sorteio | null;
  isDrawing: boolean;
  /** O resultado chegou, mas os nomes ainda estão passando. */
  isRevealing: boolean;
  isNew: boolean;
  elegiveis: number;
  seconds: number;
  names: string[];
  onRevealed: () => void;
}

/** Só mostra: quem sorteia é a API. */
export function DrawStage({ sorteio, isDrawing, isRevealing, isNew, elegiveis, seconds, names, onRevealed }: DrawStageProps) {
  const isBusy = isDrawing || isRevealing;
  const winner = isBusy ? null : sorteio;
  return (
    <section aria-live="polite" className="bg-brand rounded-card relative flex min-h-56 flex-col items-center justify-center gap-2 overflow-hidden p-6 text-center text-white">
      {isNew && winner && <Confetti key={`confete-${winner.id}`} pieces={24} />}
      <span className="text-lilac text-lg">{isBusy ? "Sorteando..." : winner ? "Quem ganhou foi" : "Pronto para sortear"}</span>
      {isDrawing ? (
        <Countdown seconds={seconds} />
      ) : isRevealing && sorteio ? (
        <NameRoulette key={sorteio.id} names={names} winner={sorteio.ganhador.nome} onFinish={onRevealed} />
      ) : (
        <motion.strong key={winner?.id ?? "vazio"} variants={popVariants} initial="hidden" animate="visible" className="display text-[42px] text-balance md:text-6xl">
          {winner ? winner.ganhador.nome : "Quem leva?"}
        </motion.strong>
      )}
      <span className="text-lilac">
        {winner ? `${winner.ganhador.codigo}, ${winner.ganhador.cidade}` : pluralize(elegiveis, "inscrição concorrendo", "inscrições concorrendo")}
      </span>
    </section>
  );
}
