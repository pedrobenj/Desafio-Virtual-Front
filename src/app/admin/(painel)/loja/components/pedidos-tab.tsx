"use client";

import { Download, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChipGroup } from "@/components/ui/chip-group";
import { EmptyState } from "@/components/ui/empty-state";
import { LoadMore } from "@/components/ui/load-more";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { StatCard } from "@/components/ui/stat-card";
import { StatGrid } from "@/components/ui/stat-grid";
import { PEDIDO_STATUS, PEDIDO_STATUS_LABEL, type PedidoStatus } from "@/enums/pedido-status.enum";
import { usePedidos } from "@/hooks/data/use-pedidos";
import { formatMoney, formatNumber } from "@/lib/utils/format";
import { toOptions } from "@/lib/utils/to-options";
import { usePedidoFilterStore } from "@/stores/pedido-filter.store";
import { EstadosCard } from "./estados-card";
import { ExportPedidosDialog } from "./export-pedidos-dialog";
import { PedidoCard } from "./pedido-card";
import { PedidoFilterDialog } from "./pedido-filter-dialog";
import { SeparacaoCard } from "./separacao-card";

const STATUS_CHIPS = [{ value: null, label: "Todos" }, ...toOptions(PEDIDO_STATUS, PEDIDO_STATUS_LABEL)];

export function PedidosTab() {
  const { filter, patch, clear } = usePedidoFilterStore();
  const [dialog, setDialog] = useState<"filter" | "export" | null>(null);
  const query = usePedidos(filter);
  const { status, ...others } = filter;
  const activeFilters = Object.values(others).filter(Boolean).length;
  const total = query.data?.resumo.pedidos;
  const toggleDialog = (name: "filter" | "export") => (open: boolean) => setDialog(open ? name : null);
  return (
    <>
      <ChipGroup<PedidoStatus | null> label="Etapa" options={STATUS_CHIPS} isSelected={(value) => value === (status ?? null)} onSelect={(value) => patch({ status: value ?? undefined, semPagarDias: undefined })} />
      <div className="grid grid-cols-2 gap-2.5 md:max-w-md">
        <Button variant="outline" size="md" onClick={() => setDialog("filter")}>
          <SlidersHorizontal aria-hidden="true" /> Filtros{activeFilters > 0 && ` (${activeFilters})`}
        </Button>
        <Button variant="outline" size="md" onClick={() => setDialog("export")}>
          <Download aria-hidden="true" /> Exportar
        </Button>
      </div>
      <QueryState query={query} skeleton={<SkeletonList count={3} itemClassName="h-48" />}>
        {({ items, resumo }) => (
          <>
            <StatGrid className="grid-cols-2 md:grid-cols-3">
              <StatCard label="Pedidos">{formatNumber(resumo.pedidos)}</StatCard>
              <StatCard label="Itens">{formatNumber(resumo.itens)}</StatCard>
              <StatCard label="Valor" className="col-span-2 md:col-span-1">
                {formatMoney(resumo.totalCentavos)}
              </StatCard>
            </StatGrid>
            <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
              <EstadosCard estados={resumo.porUf} selected={filter.uf} onSelect={(uf) => patch({ uf, cidade: undefined })} />
              <SeparacaoCard itens={resumo.separacao} />
            </div>
            {items.length ? (
              <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {items.map((pedido) => (
                  <PedidoCard key={pedido.id} pedido={pedido} />
                ))}
              </ul>
            ) : (
              <EmptyState
                title="Nenhum pedido"
                description={activeFilters ? "Nada com esses filtros." : "Não há pedidos nesta etapa."}
                action={
                  activeFilters > 0 && (
                    <Button variant="outline" size="md" onClick={clear}>
                      Limpar filtros
                    </Button>
                  )
                }
              />
            )}
            <LoadMore hasMore={query.hasNextPage} isLoading={query.isFetchingNextPage} onLoad={() => void query.fetchNextPage()} />
          </>
        )}
      </QueryState>
      <PedidoFilterDialog
        open={dialog === "filter"}
        onOpenChange={toggleDialog("filter")}
        cidades={query.data?.cidades ?? []}
        produtos={query.data?.produtos ?? []}
        total={total}
      />
      <ExportPedidosDialog open={dialog === "export"} onOpenChange={toggleDialog("export")} total={total ?? 0} filtro={filter} />
    </>
  );
}
