import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface StatCardProps {
  label: string;
  children: ReactNode;
  className?: string;
}

export function StatCard({ label, children, className }: StatCardProps) {
  return (
    <div className={cn("bg-surface min-w-0 rounded-card px-4 py-3.5 shadow-[0_1px_0_var(--edge)]", className)}>
      <dt className="text-muted text-[15px]">{label}</dt>
      <dd className="display text-[clamp(1.5rem,7.6vw,2rem)] leading-[1.1] tabular-nums md:text-[2rem]">{children}</dd>
    </div>
  );
}
