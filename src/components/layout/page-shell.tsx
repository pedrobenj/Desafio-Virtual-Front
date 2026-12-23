import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface PageShellProps {
  children: ReactNode;
  /** Formulário e leitura ficam estreitos; listas usam a largura toda. */
  narrow?: boolean;
  className?: string;
}

export function PageShell({ children, narrow, className }: PageShellProps) {
  return (
    <div className={cn("mx-auto flex w-full flex-col gap-5 px-4 py-5 sm:px-6 md:py-10", narrow ? "max-w-xl" : "max-w-6xl", className)}>
      {children}
    </div>
  );
}
