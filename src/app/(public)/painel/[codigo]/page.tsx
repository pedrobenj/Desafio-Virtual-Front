import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { PainelLoader } from "./components/painel-loader";
import { PainelSkeleton } from "./components/painel-skeleton";

export const metadata: Metadata = { title: "Meu progresso", robots: { index: false } };

export default function PainelDetalhePage({ params }: PageProps<"/painel/[codigo]">) {
  return (
    <PageShell className="max-w-5xl gap-[18px]">
      <Suspense fallback={<PainelSkeleton />}>
        <PainelLoader params={params} />
      </Suspense>
    </PageShell>
  );
}
