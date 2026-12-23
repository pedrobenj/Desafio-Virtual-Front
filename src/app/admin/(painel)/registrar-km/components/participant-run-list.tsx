"use client";

import { useState } from "react";
import { LancarKmDialog } from "@/components/km/lancar-km-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { LoadMore } from "@/components/ui/load-more";
import { QueryState } from "@/components/ui/query-state";
import { SearchField } from "@/components/ui/search-field";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { useInscricoes } from "@/hooks/data/use-inscricoes";
import type { InscricaoAdmin } from "@/types/admin-inscricao.interface";
import { ParticipantRunItem } from "./participant-run-item";

interface ParticipantRunListProps {
  desafioId: string;
}

export function ParticipantRunList({ desafioId }: ParticipantRunListProps) {
  const [busca, setBusca] = useState("");
  const [selected, setSelected] = useState<InscricaoAdmin | null>(null);
  const query = useInscricoes({ desafioId, ativas: true, busca, limite: 24 });
  return (
    <>
      <SearchField label="Buscar participante" placeholder="Nome ou celular" value={busca} onChange={setBusca} />
      <QueryState
        query={query}
        skeleton={<SkeletonList count={6} itemClassName="h-24" />}
        isEmpty={(data) => data.items.length === 0}
        empty={<EmptyState title="Ninguém encontrado" description="Só inscrições pagas e cortesias recebem km. Confira o nome ou o desafio." />}
      >
        {(data) => (
          <>
            <ul className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
              {data.items.map((inscricao) => (
                <ParticipantRunItem key={inscricao.id} inscricao={inscricao} onSelect={() => setSelected(inscricao)} />
              ))}
            </ul>
            <LoadMore hasMore={query.hasNextPage} isLoading={query.isFetchingNextPage} onLoad={() => void query.fetchNextPage()} />
          </>
        )}
      </QueryState>
      {selected && <LancarKmDialog key={selected.id} open onOpenChange={(open) => !open && setSelected(null)} inscricao={selected} />}
    </>
  );
}
