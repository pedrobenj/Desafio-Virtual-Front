import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { LojaLoader } from "./components/loja-loader";

export const metadata: Metadata = { title: "Loja" };

export default function LojaPage() {
  return (
    <PageShell>
      <h1 className="display animate-rise text-[38px]">Complete sua coleção</h1>
      <p className="text-muted text-[17px]">Medalhas de outras edições e produtos do desafio. A compra não gera inscrição nem km.</p>
      <Suspense fallback={<SkeletonList count={4} className="sm:grid sm:grid-cols-2" />}>
        <LojaLoader />
      </Suspense>
    </PageShell>
  );
}
