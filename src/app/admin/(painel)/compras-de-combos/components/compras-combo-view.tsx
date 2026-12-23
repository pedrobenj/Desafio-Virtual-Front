"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchComprasComboAction } from "@/app/actions/admin-vendas.actions";
import { ChipGroup } from "@/components/ui/chip-group";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { StatCard } from "@/components/ui/stat-card";
import { StatGrid } from "@/components/ui/stat-grid";
import { COMPRA_COMBO_STATUS, type CompraComboStatus } from "@/enums/compra-combo-status.enum";
import { INSCRICAO_STATUS_LABEL } from "@/enums/inscricao-status.enum";
import { formatMoney, formatNumber } from "@/lib/utils/format";
import { queryKeys } from "@/lib/utils/query-keys";
import { DIAS_SEM_PAGAR } from "@/lib/utils/unpaid";
import { unwrap } from "@/lib/utils/unwrap";
import { useCompraComboFilterStore } from "@/stores/compra-combo-filter.store";
import { CompraCard } from "./compra-card";

const FILTERS = [
  { value: null, label: "Todas" },
  ...COMPRA_COMBO_STATUS.map((value) => ({ value, label: INSCRICAO_STATUS_LABEL[value] })),
];

const PRAZOS = [{ value: null, label: "Qualquer prazo" }, ...DIAS_SEM_PAGAR.map((dias) => ({ value: dias, label: `Há ${dias} dias ou mais` }))];

export function ComprasComboView() {
  const { filter, setFilter } = useCompraComboFilterStore();
  const query = useQuery({
    queryKey: queryKeys.admin.comprasCombo(filter),
    queryFn: () => unwrap(fetchComprasComboAction(filter)),
    placeholderData: keepPreviousData,
  });
  return (
    <>
      <p className="text-muted">Ao confirmar o pagamento, a pessoa entra em todos os desafios do combo.</p>
      <ChipGroup<CompraComboStatus | null> label="Status" options={FILTERS} isSelected={(value) => value === (filter.status ?? null)} onSelect={(value) => setFilter({ status: value ?? undefined })} />
      {filter.status === "aguardando_pagamento" && (
        <ChipGroup<number | null>
          label="Sem pagar"
          options={PRAZOS}
          isSelected={(value) => value === (filter.semPagarDias ?? null)}
          onSelect={(value) => setFilter({ ...filter, semPagarDias: value ?? undefined })}
        />
      )}
      <QueryState
        query={query}
        skeleton={<SkeletonList count={4} itemClassName="h-44" />}
        isEmpty={(data) => data.items.length === 0}
        empty={<EmptyState title="Nenhuma compra" description="Não há compras de combo com esses filtros." />}
      >
        {({ items, resumo }) => (
          <>
            <StatGrid>
              <StatCard label="Compras">{formatNumber(resumo.compras)}</StatCard>
              <StatCard label="Recebido">{formatMoney(resumo.recebidoCentavos)}</StatCard>
            </StatGrid>
            <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {items.map((compra) => (
                <CompraCard key={compra.id} compra={compra} />
              ))}
            </ul>
          </>
        )}
      </QueryState>
    </>
  );
}
