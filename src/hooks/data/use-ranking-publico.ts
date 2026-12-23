"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchRankingPublicoAction } from "@/app/actions/publico.actions";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";
import type { FiltroClassificacao, Ranking } from "@/types/ranking.interface";

export function useRankingPublico(slug: string, filtro: FiltroClassificacao, initial: Ranking) {
  const isInitial = filtro.metaMetros === initial.metaMetros && filtro.modalidade === initial.modalidade;
  return useQuery({
    queryKey: queryKeys.rankingPublico(slug, filtro),
    queryFn: () => unwrap(fetchRankingPublicoAction(slug, filtro)),
    initialData: isInitial ? initial : undefined,
    placeholderData: keepPreviousData,
  });
}
