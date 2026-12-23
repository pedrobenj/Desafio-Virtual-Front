"use client";

import { fetchMedalhasAction } from "@/app/actions/admin-vendas.actions";
import { LowStockChips } from "@/components/admin/low-stock-chips";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { StatCard } from "@/components/ui/stat-card";
import { StatGrid } from "@/components/ui/stat-grid";
import { useAdminQuery } from "@/hooks/data/use-admin-query";
import { formatNumber } from "@/lib/utils/format";
import { queryKeys } from "@/lib/utils/query-keys";
import { useStockFilterStore } from "@/stores/stock-filter.store";
import { MedalhaCard } from "./medalha-card";

export function MedalhasView() {
  const query = useAdminQuery(queryKeys.admin.medalhas, fetchMedalhasAction);
  const { onlyLowMedals, setOnlyLowMedals } = useStockFilterStore();
  return (
    <QueryState
      query={query}
      skeleton={<SkeletonList count={4} itemClassName="h-56" />}
      isEmpty={(data) => data.items.length === 0}
      empty={<EmptyState title="Nenhuma medalha" description="Cada desafio criado ganha a sua medalha aqui." />}
    >
      {({ items, resumo }) => (
        <>
          <StatGrid>
            <StatCard label="Produzidas">{formatNumber(resumo.produzidas)}</StatCard>
            <StatCard label="Reservadas">{formatNumber(resumo.reservadas)}</StatCard>
          </StatGrid>
          <p className="text-muted">Cada inscrição reserva uma medalha. O que sobra pode ser vendido na loja.</p>
          <LowStockChips onlyLow={onlyLowMedals} onChange={setOnlyLowMedals} />
          {onlyLowMedals && !items.some((medalha) => medalha.estoqueBaixo) ? (
            <EmptyState title="Estoque em dia" description="Nenhuma medalha está acabando." />
          ) : (
            <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {items
                .filter((medalha) => !onlyLowMedals || medalha.estoqueBaixo)
                .map((medalha) => (
                  <MedalhaCard key={medalha.desafioId} medalha={medalha} />
                ))}
            </ul>
          )}
        </>
      )}
    </QueryState>
  );
}
