import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { ComboInscricaoLoader } from "./components/combo-inscricao-loader";

export const metadata: Metadata = { title: "Inscrição no combo" };

export default function ComboInscricaoPage({ params }: PageProps<"/combos/[id]/inscricao">) {
  return (
    <PageShell narrow>
      <Suspense fallback={<SkeletonList count={3} />}>
        <ComboInscricaoLoader params={params} />
      </Suspense>
    </PageShell>
  );
}
