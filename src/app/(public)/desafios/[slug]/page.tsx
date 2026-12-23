import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { getDesafio } from "@/server/api/endpoints/publico";
import { DesafioDetalheView } from "./components/desafio-detalhe-view";

export async function generateMetadata({ params }: PageProps<"/desafios/[slug]">): Promise<Metadata> {
  const desafio = await getDesafio((await params).slug);
  return desafio ? { title: desafio.nome, description: desafio.descricao } : { title: "Desafio" };
}

export default function DesafioPage({ params }: PageProps<"/desafios/[slug]">) {
  return (
    <PageShell>
      <Suspense fallback={<SkeletonList count={3} itemClassName="h-52" />}>
        <DesafioDetalheView params={params} />
      </Suspense>
    </PageShell>
  );
}
