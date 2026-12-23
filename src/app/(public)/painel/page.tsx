import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { PainelLista } from "./components/painel-lista";

export const metadata: Metadata = { title: "Meus desafios", robots: { index: false } };

export default function PainelPage() {
  return (
    <PageShell className="max-w-4xl">
      <Suspense fallback={<SkeletonList count={3} itemClassName="h-36" />}>
        <PainelLista />
      </Suspense>
    </PageShell>
  );
}
