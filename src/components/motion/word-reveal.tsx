"use client";

import { motion } from "motion/react";
import { Fragment } from "react";
import { wordVariants } from "@/animations/reveal.animation";

interface WordRevealProps {
  text: string;
}

/** Cada palavra sobe na sua vez. O texto continua inteiro para leitor de tela e busca. */
export function WordReveal({ text }: WordRevealProps) {
  return text.split(" ").map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      <motion.span variants={wordVariants} custom={index} initial="hidden" animate="visible" className="inline-block origin-bottom-left">
        {word}
      </motion.span>{" "}
    </Fragment>
  ));
}
