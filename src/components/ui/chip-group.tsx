"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils/cn";
import { Chip } from "./chip";

export interface ChipOption<T extends string | number | null> {
  value: T;
  label: string;
}

interface ChipGroupProps<T extends string | number | null> {
  label: string;
  options: readonly ChipOption<T>[];
  isSelected: (value: T) => boolean;
  onSelect: (value: T) => void;
  /** Quebra em linhas em vez de rolar para o lado. */
  wrap?: boolean;
}

export function ChipGroup<T extends string | number | null>({ label, options, isSelected, onSelect, wrap }: ChipGroupProps<T>) {
  const container = useRef<HTMLDivElement>(null);
  // Opção já escolhida fora da tela não pode passar despercebida.
  useEffect(() => {
    const row = container.current;
    const selected = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row || !selected) return;
    const center = selected.offsetLeft - row.offsetLeft - (row.clientWidth - selected.offsetWidth) / 2;
    row.scrollLeft = Math.max(0, center);
  }, []);
  return (
    <div
      ref={container}
      role="group"
      aria-label={label}
      className={cn("flex gap-2", wrap ? "flex-wrap" : "no-scrollbar -mx-4 overflow-x-auto px-4 py-1 md:mx-0 md:flex-wrap md:px-0")}
    >
      {options.map((option) => (
        <Chip
          key={String(option.value)}
          isSelected={isSelected(option.value)}
          onClick={() => onSelect(option.value)}
        >
          {option.label}
        </Chip>
      ))}
    </div>
  );
}
