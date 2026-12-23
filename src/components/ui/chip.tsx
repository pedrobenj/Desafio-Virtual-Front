import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

interface ChipProps extends ComponentProps<"button"> {
  isSelected: boolean;
}

export function Chip({ isSelected, className, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      className={cn(
        "min-h-11 flex-none rounded-full border-[1.5px] px-4 font-semibold whitespace-nowrap transition-colors",
        isSelected ? "border-ink bg-ink text-background" : "border-line bg-surface text-ink",
        className,
      )}
      {...props}
    />
  );
}
