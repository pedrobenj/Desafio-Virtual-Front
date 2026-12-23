"use client";

import { motion } from "motion/react";

const SPINS = 18;
const SECONDS = 2.4;

interface NameRouletteProps {
  /** Só para o efeito: o ganhador já veio da API. */
  names: string[];
  winner: string;
  onFinish: () => void;
}

/** Os nomes passam rápido, desaceleram e param em quem ganhou. */
export function NameRoulette({ names, winner, onFinish }: NameRouletteProps) {
  const others = names.filter((name) => name !== winner);
  const reel = [...Array.from({ length: others.length ? SPINS : 0 }, (_, index) => others[index % others.length]!), winner];
  return (
    <span aria-hidden="true" className="relative block h-16 w-full overflow-hidden md:h-20">
      <motion.span
        className="absolute inset-x-0 top-0 block"
        initial={{ y: "0%" }}
        animate={{ y: `${-100 * ((reel.length - 1) / reel.length)}%` }}
        transition={{ duration: SECONDS, ease: [0.12, 0.7, 0.1, 1] }}
        onAnimationComplete={onFinish}
      >
        {reel.map((name, index) => (
          <span key={index} className="display flex h-16 items-center justify-center text-[34px] md:h-20 md:text-5xl">
            <span className="truncate px-1">{name}</span>
          </span>
        ))}
      </motion.span>
    </span>
  );
}
