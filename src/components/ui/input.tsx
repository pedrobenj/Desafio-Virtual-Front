import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

/** Fundo branco nas duas áreas. Fonte de 17 px evita o zoom do iPhone. */
export const controlClasses =
  "block w-full min-h-[52px] rounded-[14px] border-[1.5px] border-line bg-white px-3.5 text-[17px] font-medium text-brand-dark [color-scheme:light] placeholder:text-[#6f6c86] aria-invalid:border-danger-ink aria-invalid:ring-2 aria-invalid:ring-danger-ink/40";

export function Input({ className, type = "text", ...props }: ComponentProps<"input">) {
  return <input type={type} className={cn(controlClasses, className)} {...props} />;
}
