"use client";

import { Sparkles } from "lucide-react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { fetchPremiacaoAction } from "@/app/actions/admin-resultados.actions";
import { CategoryPicker } from "@/components/ranking/category-picker";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";
import type { FiltroClassificacao } from "@/types/ranking.interface";
import { ColocadoCard } from "./colocado-card";
import { MedalhasCard } from "./medalhas-card";
import { ResultadoCard } from "./resultado-card";

/** Intervalo entre as posições: rápido ao abrir, com suspense na apresentação. */
const QUICK_STEP = 0.1;
const SHOW_STEP = 0.9;

interface PremiacaoContentProps {
  desafioId: string;
}

export function PremiacaoContent({ desafioId }: PremiacaoContentProps) {
  const [filtro, setFiltro] = useState<FiltroClassificacao>({});
  const [shows, setShows] = useState(0);
  const present = () => setShows((count) => count + 1);
  const query = useQuery({
    queryKey: queryKeys.admin.premiacao(desafioId, filtro),
    queryFn: () => unwrap(fetchPremiacaoAction(desafioId, filtro)),
    placeholderData: keepPreviousData,
  });
  return (
    <QueryState query={query} skeleton={<SkeletonList count={4} itemClassName="h-36" />}>
      {(premiacao) => (
        <>
          <CategoryPicker
            {...premiacao}
            onChange={(next) => {
              setFiltro(next);
              setShows(0);
            }}
          />
          <ResultadoCard premiacao={premiacao} onPublished={present} />
          {premiacao.colocados.length ? (
            <>
              <ol key={shows} className="grid gap-3 md:grid-cols-3">
                {premiacao.colocados.map((colocado) => (
                  <ColocadoCard
                    key={colocado.posicao}
                    colocado={colocado}
                    premiacao={premiacao}
                    delay={(premiacao.colocados.length - colocado.posicao) * (shows ? SHOW_STEP : QUICK_STEP)}
                  />
                ))}
              </ol>
              <Button variant="outline" size="md" className="md:self-start" onClick={present}>
                <Sparkles aria-hidden="true" /> Apresentar pódio
              </Button>
            </>
          ) : (
            <EmptyState title="Sem colocados" description="Ainda não há km lançados nesta meta. Veja outra meta acima." />
          )}
          <MedalhasCard medalhas={premiacao.medalhas} />
        </>
      )}
    </QueryState>
  );
}
