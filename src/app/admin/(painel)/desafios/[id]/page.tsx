import type { Metadata } from "next";
import { Suspense } from "react";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { ConfigurarLoader } from "./components/configurar-loader";

export const metadata: Metadata = { title: "Configurar desafio" };

export default function ConfigurarDesafioPage({ params }: PageProps<"/admin/desafios/[id]">) {
  return (
    <Suspense fallback={<SkeletonList count={3} itemClassName="h-48" />}>
      <ConfigurarLoader params={params} />
    </Suspense>
  );
}
