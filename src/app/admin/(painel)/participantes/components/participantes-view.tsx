"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ParticipanteDialog } from "@/components/admin/participante-dialog";
import { ChipGroup } from "@/components/ui/chip-group";
import { EmptyState } from "@/components/ui/empty-state";
import { LoadMore } from "@/components/ui/load-more";
import { QueryState } from "@/components/ui/query-state";
import { SearchField } from "@/components/ui/search-field";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { StatCard } from "@/components/ui/stat-card";
import { StatGrid } from "@/components/ui/stat-grid";
import { SEGMENTO_PARTICIPANTE, SEGMENTO_PARTICIPANTE_LABEL, type SegmentoParticipante } from "@/enums/segmento-participante.enum";
import { useParticipantes } from "@/hooks/data/use-participantes";
import { formatKmValue, formatNumber, pluralize } from "@/lib/utils/format";
import { ParticipanteItem } from "./participante-item";

export function ParticipantesView() {
  const [busca, setBusca] = useState("");
  const [segmento, setSegmento] = useState<SegmentoParticipante>("todos");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const query = useParticipantes(busca, segmento);
  const resumo = query.data?.resumo;
  return (
    <>
      <StatGrid className="grid-cols-3 md:grid-cols-3">
        <StatCard label="Pessoas">{resumo ? formatNumber(resumo.pessoas) : "—"}</StatCard>
        <StatCard label="Voltaram">{resumo ? formatNumber(resumo.voltaram) : "—"}</StatCard>
        <StatCard label="Km">{resumo ? formatKmValue(resumo.distanciaMetros, 0) : "—"}</StatCard>
      </StatGrid>
      {Boolean(resumo?.conferenciasPendentes) && (
        <Link href="/admin/conferencia" className="bg-warning-soft text-warning-ink rounded-control flex min-h-14 items-center justify-between gap-3 px-4 py-2 font-semibold">
          {pluralize(resumo!.conferenciasPendentes, "cadastro para conferir", "cadastros para conferir")}
          <ChevronRight className="size-5 flex-none" aria-hidden="true" />
        </Link>
      )}
      <SearchField label="Buscar" placeholder="Nome, WhatsApp ou cidade" value={busca} onChange={setBusca} />
      <ChipGroup
        label="Grupo"
        options={SEGMENTO_PARTICIPANTE.map((value) => ({ value, label: SEGMENTO_PARTICIPANTE_LABEL[value] }))}
        isSelected={(value) => value === segmento}
        onSelect={setSegmento}
      />
      <QueryState
        query={query}
        skeleton={<SkeletonList count={6} itemClassName="h-20" />}
        isEmpty={(data) => data.items.length === 0}
        empty={<EmptyState title="Ninguém encontrado" description="Tente outro nome, número ou grupo." />}
      >
        {(data) => (
          <>
            <ul className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
              {data.items.map((participante) => (
                <ParticipanteItem key={participante.id} participante={participante} onOpen={() => setSelectedId(participante.id)} />
              ))}
            </ul>
            <LoadMore hasMore={query.hasNextPage} isLoading={query.isFetchingNextPage} onLoad={() => void query.fetchNextPage()} />
          </>
        )}
      </QueryState>
      {selectedId && <ParticipanteDialog key={selectedId} id={selectedId} onClose={() => setSelectedId(null)} />}
    </>
  );
}
