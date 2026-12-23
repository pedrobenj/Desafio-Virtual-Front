"use client";

import { cn } from "@/lib/utils/cn";

interface SegmentedProps<T extends string> {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

export function Segmented<T extends string>({ label, options, value, onChange }: SegmentedProps<T>) {
  return (
    <div role="group" aria-label={label} className="bg-track flex gap-1 rounded-2xl p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={cn("min-h-11 flex-1 rounded-xl px-1 font-semibold transition-colors", option.value === value && "bg-ink text-background")}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
