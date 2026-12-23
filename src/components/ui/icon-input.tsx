import type { LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import { Input } from "./input";

interface IconInputProps extends ComponentProps<"input"> {
  icon: LucideIcon;
  /** Botão no fim do campo. */
  action?: ReactNode;
}

export function IconInput({ icon: Icon, action, className, ...props }: IconInputProps) {
  return (
    <span className="relative block">
      <Icon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-[#6f6c86]" aria-hidden="true" />
      <Input className={cn("pl-12", action && "pr-14", className)} {...props} />
      {action && <span className="absolute inset-y-0 right-1 flex items-center">{action}</span>}
    </span>
  );
}
