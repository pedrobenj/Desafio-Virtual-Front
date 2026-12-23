import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { CompraComboLoader } from "./components/compra-combo-loader";

export const metadata: Metadata = { title: "Situação da compra", robots: { index: false } };

export default function CompraComboPage({ params }: PageProps<"/combos/compras/[codigo]">) {
  return (
    <PageShell narrow>
      <Suspense fallback={<SkeletonList count={2} itemClassName="h-60" />}>
        <CompraComboLoader params={params} />
      </Suspense>
    </PageShell>
  );
}
