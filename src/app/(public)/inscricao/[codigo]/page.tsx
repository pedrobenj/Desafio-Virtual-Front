import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { SituacaoLoader } from "./components/situacao-loader";

export const metadata: Metadata = { title: "Situação da inscrição", robots: { index: false } };

export default function SituacaoPage({ params }: PageProps<"/inscricao/[codigo]">) {
  return (
    <PageShell narrow>
      <Suspense fallback={<SkeletonList count={2} itemClassName="h-60" />}>
        <SituacaoLoader params={params} />
      </Suspense>
    </PageShell>
  );
}
