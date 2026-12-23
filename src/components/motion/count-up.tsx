"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

interface CountUpProps {
  value: number;
  format: (value: number) => string;
  /** Em listas: não conta ao abrir, só quando o valor muda. */
  onlyOnChange?: boolean;
}

/** O valor final já está no HTML; a contagem só troca o texto enquanto anima. */
export function CountUp({ value, format, onlyOnChange = false }: CountUpProps) {
  const element = useRef<HTMLSpanElement>(null);
  const previous = useRef(onlyOnChange ? value : 0);
  const formatter = useRef(format);
  const reduced = useReducedMotion();
  useEffect(() => {
    formatter.current = format;
  });
  useEffect(() => {
    const node = element.current;
    if (!node) return;
    const from = previous.current;
    previous.current = value;
    if (reduced || from === value) {
      node.textContent = formatter.current(value);
      return;
    }
    const controls = animate(from, value, {
      duration: 1,
      ease: "easeOut",
      onUpdate: (current) => {
        node.textContent = formatter.current(current);
      },
      onComplete: () => {
        node.textContent = formatter.current(value);
      },
    });
    return () => controls.stop();
  }, [value, reduced]);
  return (
    <span className="tabular-nums">
      <span ref={element} aria-hidden="true" suppressHydrationWarning>
        {format(value)}
      </span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
}
