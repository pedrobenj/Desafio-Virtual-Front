import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { InscricaoLoader } from "./components/inscricao-loader";

export const metadata: Metadata = { title: "Inscrição" };

export default function InscricaoPage({ params }: PageProps<"/desafios/[slug]/inscricao">) {
  return (
    <PageShell narrow>
      <Suspense fallback={<SkeletonList count={3} />}>
        <InscricaoLoader params={params} />
      </Suspense>
    </PageShell>
  );
}
