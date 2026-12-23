import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

export function Card({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      className={cn("bg-surface rounded-card p-4 shadow-[0_1px_0_var(--edge)]", className)}
      {...props}
    />
  );
}
