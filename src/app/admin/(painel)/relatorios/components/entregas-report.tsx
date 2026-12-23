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
import { ENTREGA_STATUS, ENTREGA_STATUS_LABEL } from "@/enums/entrega-status.enum";
import { useEntregas } from "@/hooks/data/use-entregas";
import { useExport } from "@/hooks/data/use-export";
import { formatNumber, pluralize } from "@/lib/utils/format";
import { useRelatorioStore } from "@/stores/relatorio.store";
import { CidadeCard } from "./cidade-card";
import { EntregaFilterDialog } from "./entrega-filter-dialog";

const SHORTCUTS = [
  { value: "todas", label: "Todas" },
  { value: "prontas", label: "Prontas para enviar" },
] as const;

interface EntregasReportProps {
  /** Sem ele, junta todos os desafios. */
  desafioId: string | undefined;
}

export function EntregasReport({ desafioId }: EntregasReportProps) {
  const { filter, patch, clear } = useRelatorioStore();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const query = useEntregas({ ...filter, desafioId });
  const exportFile = useExport();
  const isReady = filter.situacao === "concluido" && filter.status === "pendente";
  const activeFilters = Object.values(filter).filter(Boolean).length;
  const filtros = Object.fromEntries(Object.entries(filter).filter(([, value]) => value !== undefined));
  return (
    <>
      <ChipGroup
        label="Atalhos"
        options={SHORTCUTS}
        isSelected={(value) => (value === "prontas" ? isReady : !filter.situacao && !filter.status)}
        onSelect={(value) => patch(value === "prontas" ? { situacao: "concluido", status: "pendente" } : { situacao: undefined, status: undefined })}
      />
      <div className="grid grid-cols-2 gap-2.5 md:max-w-md">
        <Button variant="outline" size="md" onClick={() => setIsFilterOpen(true)}>
          <SlidersHorizontal aria-hidden="true" /> Filtros{activeFilters > 0 && ` (${activeFilters})`}
        </Button>
        <Button variant="outline" size="md" isLoading={exportFile.isPending} onClick={() => exportFile.mutate({ tipo: "entregas", formato: "pdf", desafioId, filtros })}>
          <Download aria-hidden="true" /> PDF
        </Button>
      </div>
      <QueryState
        query={query}
        skeleton={<SkeletonList count={4} itemClassName="h-40" />}
        isEmpty={(data) => data.items.length === 0}
        empty={
          <EmptyState
            title="Ninguém nesta lista"
            description="Nenhuma pessoa com esses filtros."
            action={
              <Button variant="outline" size="md" onClick={clear}>
                Limpar filtros
              </Button>
            }
          />
        }
      >
        {(data) => {
          const { resumo } = data;
          const cidades = [...Map.groupBy(data.items, (item) => [item.cidade, item.uf].filter(Boolean).join(", "))];
          return (
            <>
              <p className="text-muted">
                {pluralize(resumo.participantes, "participante", "participantes")} em {pluralize(resumo.cidades, "cidade", "cidades")}:{" "}
                {pluralize(resumo.porSituacao.ativo, "ativo", "ativos")}, {pluralize(resumo.porSituacao.concluido, "concluído", "concluídos")} e{" "}
                {pluralize(resumo.porSituacao.cancelado, "cancelado", "cancelados")}.
              </p>
              <StatGrid>
                {ENTREGA_STATUS.map((status) => (
                  <StatCard key={status} label={ENTREGA_STATUS_LABEL[status]}>
                    {formatNumber(resumo.porStatus[status])}
                  </StatCard>
                ))}
              </StatGrid>
              <div className="grid gap-3 lg:grid-cols-2 lg:items-start">
                {cidades.map(([cidade, entregas]) => (
                  <CidadeCard key={cidade} cidade={cidade} entregas={entregas} showDesafio={!desafioId} />
                ))}
              </div>
              <LoadMore hasMore={query.hasNextPage} isLoading={query.isFetchingNextPage} onLoad={() => void query.fetchNextPage()} />
            </>
          );
        }}
      </QueryState>
      <EntregaFilterDialog
        open={isFilterOpen}
        onOpenChange={setIsFilterOpen}
        cidades={query.data?.cidades ?? []}
        total={query.data?.resumo.participantes}
      />
    </>
  );
}
