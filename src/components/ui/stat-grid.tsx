import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface StatGridProps {
  children: ReactNode;
  className?: string;
}

export function StatGrid({ children, className }: StatGridProps) {
  return <dl className={cn("grid grid-cols-2 gap-2.5 md:grid-cols-4", className)}>{children}</dl>;
}
