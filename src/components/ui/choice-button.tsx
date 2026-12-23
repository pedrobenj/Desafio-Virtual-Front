import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

interface ChoiceButtonProps extends ComponentProps<"button"> {
  isSelected: boolean;
}

/** Opção grande de escolha: meta, modalidade, forma de pagamento. */
export function ChoiceButton({ isSelected, className, ...props }: ChoiceButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      className={cn(
        "rounded-control min-h-[58px] border-2 px-2 text-lg font-bold transition-transform active:scale-[.97]",
        isSelected ? "border-highlight bg-highlight text-brand-dark" : "border-track bg-surface text-ink",
        className,
      )}
      {...props}
    />
  );
}
