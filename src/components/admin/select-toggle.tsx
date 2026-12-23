import { Square, SquareCheckBig } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface SelectToggleProps {
  /** O que está sendo marcado, para leitor de tela. */
  name: string;
  label: string;
  isSelected: boolean;
  disabled: boolean;
  onToggle: () => void;
}

export function SelectToggle({ name, label, isSelected, disabled, onToggle }: SelectToggleProps) {
  const Icon = isSelected ? SquareCheckBig : Square;
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={isSelected}
      aria-label={`${name}: ${label}`}
      disabled={disabled}
      onClick={onToggle}
      className={cn(
        "flex min-h-11 w-full items-center gap-2.5 rounded-[14px] border-[1.5px] px-3.5 text-left font-semibold transition-colors disabled:opacity-45",
        isSelected ? "border-ink bg-ink text-background" : "border-line bg-surface",
      )}
    >
      <Icon className="size-5 flex-none" aria-hidden="true" />
      <span className="min-w-0">{label}</span>
    </button>
  );
}
