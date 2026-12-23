import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 rounded-control text-center font-bold transition-transform duration-150 active:scale-[.97] disabled:opacity-60 disabled:active:scale-100 [&_svg]:size-[22px] [&_svg]:flex-none",
  {
    variants: {
      variant: {
        primary: "bg-cta text-brand-dark",
        highlight: "bg-highlight text-brand-dark",
        success: "bg-success text-white",
        whatsapp: "bg-[#25c26a] text-brand-dark",
        outline: "border-line text-ink border-[1.5px] bg-surface font-semibold",
        soft: "bg-surface-muted text-ink font-semibold",
        danger: "bg-danger-ink text-white",
        ghost: "text-ink font-semibold",
      },
      size: {
        lg: "min-h-[54px] px-5 text-lg",
        md: "min-h-12 px-4 text-base",
        sm: "min-h-11 px-3.5 text-base",
        icon: "size-11 rounded-[14px] p-0",
      },
      block: { true: "w-full", false: "" },
    },
    defaultVariants: { variant: "primary", size: "lg", block: false },
  },
);

interface ButtonProps extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  /** Bloqueia o clique repetido enquanto o envio está em curso. */
  isLoading?: boolean;
}

export function Button({ className, variant, size, block, asChild, isLoading, disabled, type, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size, block }), className);
  if (asChild) return <Slot.Root className={classes} {...props} />;
  return (
    <button
      type={type ?? "button"}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={classes}
      {...props}
    />
  );
}
