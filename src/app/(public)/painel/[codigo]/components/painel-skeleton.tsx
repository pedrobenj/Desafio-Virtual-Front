import { Skeleton } from "@/components/ui/skeleton";

export function PainelSkeleton() {
  return (
    <div role="status" aria-label="Carregando seu progresso" className="flex flex-col gap-[18px]">
      <Skeleton className="h-12" />
      <Skeleton className="h-[330px]" />
      <Skeleton className="h-24" />
      <Skeleton className="h-44" />
    </div>
  );
}
