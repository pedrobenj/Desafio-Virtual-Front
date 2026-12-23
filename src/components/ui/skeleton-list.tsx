import { cn } from "@/lib/utils/cn";
import { Skeleton } from "./skeleton";

interface SkeletonListProps {
  count?: number;
  itemClassName?: string;
  className?: string;
}

export function SkeletonList({ count = 4, itemClassName, className }: SkeletonListProps) {
  return (
    <div role="status" aria-label="Carregando" className={cn("flex flex-col gap-3", className)}>
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} className={cn("h-32", itemClassName)} />
      ))}
    </div>
  );
}
