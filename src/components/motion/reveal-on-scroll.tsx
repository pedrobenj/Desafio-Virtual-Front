"use client";

import { animate, inView } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { SPRING } from "@/animations/reveal.animation";
import { cn } from "@/lib/utils/cn";

const EFFECT = {
  rise: { css: "animate-rise", from: { y: 32 } },
  pop: { css: "animate-pop", from: { scale: 0.4 } },
} as const;
const STAGGER = 0.07;
/** Listas longas não esperam a fila inteira. */
const MAX_STEPS = 5;

interface RevealOnScrollProps {
  children: ReactNode;
  as?: "div" | "li" | "span";
  effect?: keyof typeof EFFECT;
  /** Posição na lista: cada item entra um pouco depois do anterior. */
  order?: number;
  className?: string;
}

/**
 * O que já está na tela entra por CSS, sem esperar o JavaScript.
 * O que está abaixo fica guardado e entra com mola quando a pessoa chega lá.
 */
export function RevealOnScroll({ children, as: Tag = "div", effect = "rise", order = 0, className }: RevealOnScrollProps) {
  const element = useRef<HTMLElement>(null);
  const delay = Math.min(order, MAX_STEPS) * STAGGER;
  useEffect(() => {
    const node = element.current;
    if (!node || node.getBoundingClientRect().top < window.innerHeight) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let controls: ReturnType<typeof animate> | undefined;
    node.style.animationName = "none";
    node.style.opacity = "0";
    const stop = inView(
      node,
      () => {
        const from = EFFECT[effect].from;
        const movement = "y" in from ? { y: [from.y, 0] } : { scale: [from.scale, 1] };
        controls = animate(node, { opacity: [0, 1], ...movement }, { ...SPRING, delay, opacity: { duration: 0.25, delay } });
      },
      { margin: "0px 0px -5% 0px" },
    );
    return () => {
      stop();
      controls?.stop();
      node.style.animationName = "";
      node.style.opacity = "";
      node.style.transform = "";
    };
  }, [delay, effect]);
  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        element.current = node;
      }}
      className={cn(EFFECT[effect].css, className)}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </Tag>
  );
}
