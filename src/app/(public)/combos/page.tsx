import type { Metadata } from "next";
import { Suspense } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { CombosLoader } from "./components/combos-loader";

export const metadata: Metadata = {
  title: "Combos",
  description: "Vários desafios em uma inscrição só, pagando menos.",
};

export default function CombosPage() {
  return (
    <PageShell>
      <h1 className="display animate-rise text-[38px]">Combos de desafios</h1>
      <p className="text-muted text-[17px]">Garanta vários desafios de uma vez e pague menos. Cada um tem a sua meta e a sua medalha.</p>
      <Suspense fallback={<SkeletonList count={2} itemClassName="h-80" className="md:grid md:grid-cols-2" />}>
        <CombosLoader />
      </Suspense>
    </PageShell>
  );
}
