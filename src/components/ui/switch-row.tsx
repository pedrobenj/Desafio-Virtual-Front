"use client";

import { Switch } from "radix-ui";
import { useId } from "react";
import { cn } from "@/lib/utils/cn";

interface SwitchRowProps {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function SwitchRow({ label, checked, onCheckedChange, disabled, className }: SwitchRowProps) {
  const id = useId();
  return (
    <div className={cn("flex min-h-12 items-center justify-between gap-3", className)}>
      <label htmlFor={id} className="flex-1 cursor-pointer py-2 font-medium">
        {label}
      </label>
      <Switch.Root
        id={id}
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className="group grid h-11 w-14 flex-none place-items-center disabled:opacity-60"
      >
        <span className="group-data-[state=checked]:bg-success block h-8 w-[52px] rounded-full bg-[#8b86aa] p-[3px] transition-colors">
          <Switch.Thumb className="block size-[26px] rounded-full bg-white transition-transform data-[state=checked]:translate-x-5" />
        </span>
      </Switch.Root>
    </div>
  );
}
