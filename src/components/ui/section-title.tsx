import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

export function SectionTitle({ className, ...props }: ComponentProps<"h2">) {
  return <h2 className={cn("display text-[26px]", className)} {...props} />;
}
