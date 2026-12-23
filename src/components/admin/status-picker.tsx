"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { toneVariants, type Tone } from "@/components/ui/badge";
import { OptionList } from "@/components/ui/option-list";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { cn } from "@/lib/utils/cn";

interface StatusPickerProps<S extends string> {
  title: string;
  status: S;
  statuses: readonly S[];
  labels: Record<S, string>;
  tones: Record<S, Tone>;
  isSaving?: boolean;
  onChange: (status: S) => void;
}

/** A própria etiqueta de status é o botão que o altera. */
export function StatusPicker<S extends string>({ title, status, statuses, labels, tones, isSaving, onChange }: StatusPickerProps<S>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`${title}: ${labels[status]}. Alterar`}
        disabled={isSaving}
        onClick={() => setOpen(true)}
        className={cn(toneVariants({ tone: tones[status] }), "flex min-h-11 min-w-0 flex-1 items-center justify-between gap-2 rounded-[14px] px-3.5 text-left font-semibold disabled:opacity-60")}
      >
        <span className="truncate">{labels[status]}</span>
        <ChevronDown className="size-[18px] flex-none" aria-hidden="true" />
      </button>
      <ResponsiveDialog open={open} onOpenChange={setOpen} title={title}>
        <OptionList
          options={statuses.map((value) => ({ value, label: labels[value] }))}
          value={status}
          onSelect={(next) => {
            setOpen(false);
            if (next !== status) onChange(next);
          }}
        />
      </ResponsiveDialog>
    </>
  );
}
