"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { fetchPremiacaoAction } from "@/app/actions/admin-resultados.actions";
import { CategoryPicker } from "@/components/ranking/category-picker";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";
import type { FiltroClassificacao } from "@/types/ranking.interface";
import { ColocadoCard } from "./colocado-card";
import { MedalhasCard } from "./medalhas-card";
import { ResultadoCard } from "./resultado-card";

interface PremiacaoContentProps {
  desafioId: string;
}

export function PremiacaoContent({ desafioId }: PremiacaoContentProps) {
  const [filtro, setFiltro] = useState<FiltroClassificacao>({});
  const query = useQuery({
    queryKey: queryKeys.admin.premiacao(desafioId, filtro),
    queryFn: () => unwrap(fetchPremiacaoAction(desafioId, filtro)),
    placeholderData: keepPreviousData,
  });
  return (
    <QueryState query={query} skeleton={<SkeletonList count={4} itemClassName="h-36" />}>
      {(premiacao) => (
        <>
          <CategoryPicker {...premiacao} onChange={setFiltro} />
          <ResultadoCard premiacao={premiacao} />
          {premiacao.colocados.length ? (
            <ol className="grid gap-3 md:grid-cols-3">
              {premiacao.colocados.map((colocado) => (
                <ColocadoCard key={colocado.posicao} colocado={colocado} premiacao={premiacao} />
              ))}
            </ol>
          ) : (
            <EmptyState title="Sem colocados" description="Ainda não há km lançados nesta meta. Veja outra meta acima." />
          )}
          <MedalhasCard medalhas={premiacao.medalhas} />
        </>
      )}
    </QueryState>
  );
}
