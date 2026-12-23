"use client";

import { Download, SlidersHorizontal } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChipGroup } from "@/components/ui/chip-group";
import { EmptyState } from "@/components/ui/empty-state";
import { LoadMore } from "@/components/ui/load-more";
import { QueryState } from "@/components/ui/query-state";
import { SearchField } from "@/components/ui/search-field";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { StatCard } from "@/components/ui/stat-card";
import { StatGrid } from "@/components/ui/stat-grid";
import { INSCRICAO_STATUS, INSCRICAO_STATUS_LABEL, type InscricaoStatus } from "@/enums/inscricao-status.enum";
import { useInscricoes } from "@/hooks/data/use-inscricoes";
import { useSettledKey } from "@/hooks/use-settled-key";
import { formatMoney, formatNumber } from "@/lib/utils/format";
import { useInscricaoFilterStore } from "@/stores/inscricao-filter.store";
import type { InscricaoAdmin } from "@/types/admin-inscricao.interface";
import { ExportInscricoesDialog } from "./export-inscricoes-dialog";
import { InscricaoDetailDialog } from "./inscricao-detail-dialog";
import { InscricaoFilterDialog } from "./inscricao-filter-dialog";
import { InscricaoItem } from "./inscricao-item";

const STATUS_CHIPS: { value: InscricaoStatus | null; label: string }[] = [
  { value: null, label: "Todas" },
  ...INSCRICAO_STATUS.map((value) => ({ value, label: INSCRICAO_STATUS_LABEL[value] })),
];

export function InscricoesView() {
  const { busca, filter, setBusca, patch, clear } = useInscricaoFilterStore();
  const query = useInscricoes({ ...filter, busca });
  const listKey = useSettledKey({ ...filter, busca }, query.isPlaceholderData);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [selected, setSelected] = useState<InscricaoAdmin | null>(null);
  const activeFilters = [filter.desafioId, filter.metaMetros, filter.de, filter.ate, filter.semPagarDias].filter(Boolean).length;
  const resumo = query.data?.resumo;
  return (
    <>
      <StatGrid>
        <StatCard label="Listadas">{resumo ? formatNumber(resumo.listadas) : "—"}</StatCard>
        <StatCard label="Pagas">{resumo ? formatNumber(resumo.pagas) : "—"}</StatCard>
        <StatCard label="Cortesias">{resumo ? formatNumber(resumo.cortesias) : "—"}</StatCard>
        <StatCard label="Recebido">{resumo ? formatMoney(resumo.recebidoCentavos) : "—"}</StatCard>
      </StatGrid>
      <SearchField label="Buscar" placeholder="Nome, WhatsApp ou nº da inscrição" value={busca} onChange={setBusca} />
      <ChipGroup
        label="Status"
        options={STATUS_CHIPS}
        isSelected={(value) => value === (filter.status ?? null)}
        onSelect={(value) => patch({ status: value ?? undefined, semPagarDias: undefined })}
      />
      <div className="grid grid-cols-2 gap-2.5 md:max-w-md">
        <Button variant="outline" size="md" onClick={() => setIsFilterOpen(true)}>
          <SlidersHorizontal aria-hidden="true" /> Filtros{activeFilters > 0 && ` (${activeFilters})`}
        </Button>
        <Button variant="outline" size="md" onClick={() => setIsExportOpen(true)}>
          <Download aria-hidden="true" /> Exportar
        </Button>
      </div>
      <QueryState
        query={query}
        skeleton={<SkeletonList count={5} />}
        isEmpty={(data) => data.items.length === 0}
        empty={
          <EmptyState
            title="Nenhuma inscrição"
            description="Nada com esses filtros. Limpe os filtros para ver mais."
            action={
              <Button variant="outline" size="md" onClick={clear}>
                Limpar filtros
              </Button>
            }
          />
        }
      >
        {(data) => (
          <>
            <ul key={listKey} className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence initial={false}>
                {data.items.map((inscricao) => (
                  <InscricaoItem key={inscricao.id} inscricao={inscricao} onOpen={() => setSelected(inscricao)} />
                ))}
              </AnimatePresence>
            </ul>
            <LoadMore hasMore={query.hasNextPage} isLoading={query.isFetchingNextPage} onLoad={() => void query.fetchNextPage()} />
          </>
        )}
      </QueryState>
      <InscricaoFilterDialog open={isFilterOpen} onOpenChange={setIsFilterOpen} total={resumo?.listadas} />
      <ExportInscricoesDialog
        open={isExportOpen}
        onOpenChange={setIsExportOpen}
        total={resumo?.listadas ?? 0}
        filtro={{ ...filter, busca: busca.trim() || undefined }}
      />
      <InscricaoDetailDialog key={selected?.id} inscricao={selected} onClose={() => setSelected(null)} />
    </>
  );
}
