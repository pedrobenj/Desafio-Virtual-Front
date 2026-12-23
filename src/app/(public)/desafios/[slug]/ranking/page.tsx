import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { RankingLoader } from "./components/ranking-loader";

export const metadata: Metadata = { title: "Ranking" };

export default function RankingPage({ params }: PageProps<"/desafios/[slug]/ranking">) {
  return (
    <PageShell className="max-w-3xl">
      <Suspense fallback={<SkeletonList count={5} itemClassName="h-20" />}>
        <RankingLoader params={params} />
      </Suspense>
    </PageShell>
  );
}
