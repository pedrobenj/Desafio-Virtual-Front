"use client";

import { motion } from "motion/react";
import { EASE_OUT } from "@/animations/reveal.animation";
import { cn } from "@/lib/utils/cn";

interface BarColumnProps {
  percent: number;
  /** Espera, em segundos, antes de crescer. */
  delay: number;
  label: string;
  isActive: boolean;
  onHover: () => void;
  onSelect: () => void;
}

/** A coluna inteira é a área de toque; a barra é só o desenho. */
export function BarColumn({ percent, delay, label, isActive, onHover, onSelect }: BarColumnProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={isActive}
      onClick={onSelect}
      onMouseEnter={onHover}
      onFocus={onHover}
      className="flex h-full min-w-0 flex-1 items-end justify-center px-px"
    >
      <motion.span
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.4, ease: EASE_OUT, delay }}
        style={{ height: percent > 0 ? `max(3px, ${percent}%)` : 0 }}
        className={cn("block w-full max-w-9 origin-bottom rounded-t-[4px]", isActive ? "bg-cta" : "bg-chart")}
      />
    </button>
  );
}
