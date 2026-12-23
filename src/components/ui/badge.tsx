import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

export const toneVariants = cva("", {
  variants: {
    tone: {
      success: "bg-success-soft text-success-ink",
      warning: "bg-warning-soft text-warning-ink",
      danger: "bg-danger-soft text-danger-ink",
      info: "bg-info-soft text-info-ink",
      courtesy: "bg-courtesy-soft text-courtesy-ink",
      neutral: "bg-neutral-soft text-neutral-ink",
      highlight: "bg-highlight text-brand-dark",
    },
  },
  defaultVariants: { tone: "neutral" },
});

export type Tone = NonNullable<VariantProps<typeof toneVariants>["tone"]>;

interface BadgeProps extends ComponentProps<"span"> {
  tone: Tone;
}

/** Sempre com texto: a cor sozinha não informa. */
export function Badge({ tone, className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(toneVariants({ tone }), "inline-flex min-h-7 flex-none items-center rounded-full px-3 text-[15px] font-semibold", className)}
      {...props}
    />
  );
}
