"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils/cn";
import { OptionList, type PickerOption } from "./option-list";
import { ResponsiveDialog } from "./responsive-dialog";

interface OptionPickerProps<T extends string> {
  title: string;
  options: readonly PickerOption<T>[];
  value: T | null;
  onChange: (value: T) => void;
  disabled?: boolean;
  className?: string;
}

/** Botão que mostra a escolha atual e abre a lista. */
export function OptionPicker<T extends string>({ title, options, value, onChange, disabled, className }: OptionPickerProps<T>) {
  const [open, setOpen] = useState(false);
  const current = options.find((option) => option.value === value);
  return (
    <>
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="dialog"
        aria-label={`${title}: ${current?.label ?? "escolher"}`}
        onClick={() => setOpen(true)}
        className={cn(
          "border-line bg-surface flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl border-[1.5px] px-4 text-left font-bold disabled:opacity-60",
          className,
        )}
      >
        <span className="min-w-0 truncate">{current?.label ?? title}</span>
        <ChevronDown className="size-5 flex-none" aria-hidden="true" />
      </button>
      <ResponsiveDialog open={open} onOpenChange={setOpen} title={title}>
        <OptionList
          options={options}
          value={value}
          onSelect={(next) => {
            setOpen(false);
            if (next !== value) onChange(next);
          }}
        />
      </ResponsiveDialog>
    </>
  );
}
