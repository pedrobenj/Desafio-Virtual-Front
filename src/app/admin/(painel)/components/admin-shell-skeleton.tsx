import { SkeletonList } from "@/components/ui/skeleton-list";

export function AdminShellSkeleton() {
  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[260px_minmax(0,1fr)]">
      <div className="border-track hidden border-r lg:block" />
      <div>
        <div className="border-track h-[68px] border-b lg:hidden" />
        <SkeletonList count={4} className="mx-auto max-w-6xl p-4 md:p-8" />
      </div>
    </div>
  );
}
