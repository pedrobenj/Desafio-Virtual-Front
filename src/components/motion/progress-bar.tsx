"use client";

import { motion } from "motion/react";
import { EASE_OUT } from "@/animations/reveal.animation";
import { cn } from "@/lib/utils/cn";

interface ProgressBarProps {
  /** 0 a 100 */
  value: number;
  /** Texto para leitor de tela. Sem ele, a barra é decorativa. */
  label?: string;
  className?: string;
  barClassName?: string;
}

export function ProgressBar({ value, label, className, barClassName }: ProgressBarProps) {
  const percent = Math.min(100, Math.max(0, value));
  const a11y = label
    ? { role: "progressbar", "aria-label": label, "aria-valuenow": Math.round(percent), "aria-valuemin": 0, "aria-valuemax": 100 }
    : { "aria-hidden": true };
  return (
    <div {...a11y} className={cn("bg-track h-2 overflow-hidden rounded-full", className)}>
      <motion.div
        className={cn("bg-cta h-full w-full rounded-full", barClassName)}
        initial={{ x: "-100%" }}
        animate={{ x: `${percent - 100}%` }}
        transition={{ duration: 0.8, ease: EASE_OUT }}
      />
    </div>
  );
}
