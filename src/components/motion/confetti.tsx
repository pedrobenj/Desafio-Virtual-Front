"use client";

import { motion, useReducedMotion } from "motion/react";

const COLORS = ["#FF6A1F", "#FFC02E", "#2FB8FF", "#FFFFFF", "#25C26A"];

interface ConfettiProps {
  pieces?: number;
}

export function Confetti({ pieces = 40 }: ConfettiProps) {
  const reduced = useReducedMotion();
  if (reduced) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: pieces }, (_, index) => (
        <motion.span
          key={index}
          className="absolute top-0 h-[18px] w-2.5 rounded-[3px]"
          style={{ left: `${(index * 37) % 100}%`, backgroundColor: COLORS[index % COLORS.length] }}
          initial={{ y: -60, rotate: 0, opacity: 1 }}
          animate={{ y: "100dvh", rotate: 620, opacity: [1, 1, 0] }}
          transition={{ duration: 1.5, delay: ((index * 53) % 60) / 100, ease: "easeIn" }}
        />
      ))}
    </div>
  );
}
