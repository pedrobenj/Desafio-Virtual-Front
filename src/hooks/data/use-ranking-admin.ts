"use client";

import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { fetchRankingAction } from "@/app/actions/admin-resultados.actions";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";
import type { FiltroClassificacao } from "@/types/ranking.interface";

export function useRankingAdmin(desafioId: string, filtro: FiltroClassificacao) {
  return useInfiniteQuery({
    queryKey: queryKeys.admin.ranking(desafioId, filtro),
    queryFn: ({ pageParam }) => unwrap(fetchRankingAction(desafioId, { ...filtro, cursor: pageParam })),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.nextCursor ?? undefined,
    placeholderData: keepPreviousData,
    select: ({ pages }) => ({ ...pages[0]!, items: pages.flatMap((page) => page.items) }),
  });
}
