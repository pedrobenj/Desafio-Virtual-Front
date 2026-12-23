"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface PickerOption<T extends string> {
  value: T;
  label: string;
  detail?: string;
}

interface OptionListProps<T extends string> {
  options: readonly PickerOption<T>[];
  value: T | null;
  onSelect: (value: T) => void;
}

export function OptionList<T extends string>({ options, value, onSelect }: OptionListProps<T>) {
  return (
    <ul className="flex flex-col gap-2">
      {options.map((option) => (
        <li key={option.value}>
          <button
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onSelect(option.value)}
            className={cn(
              "rounded-control flex min-h-14 w-full items-center justify-between gap-3 border-[1.5px] px-4 py-2 text-left font-semibold",
              option.value === value ? "border-cta bg-surface-muted" : "border-line",
            )}
          >
            <span className="min-w-0">
              {option.label}
              {option.detail && <span className="text-muted block text-[15px] font-normal">{option.detail}</span>}
            </span>
            {option.value === value && <Check className="size-5 flex-none" aria-hidden="true" />}
          </button>
        </li>
      ))}
    </ul>
  );
}
