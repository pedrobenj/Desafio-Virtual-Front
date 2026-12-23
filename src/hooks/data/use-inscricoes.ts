"use client";

import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { fetchInscricoesAction } from "@/app/actions/admin-cadastros.actions";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";
import type { FiltroInscricoes } from "@/types/admin-inscricao.interface";

/** A busca espera a pessoa parar de digitar; os outros filtros valem na hora. */
export function useInscricoes({ busca = "", ...filter }: FiltroInscricoes) {
  const debounced = useDebouncedValue(busca.trim());
  const filtro: FiltroInscricoes = { ...filter, busca: debounced || undefined };
  return useInfiniteQuery({
    queryKey: queryKeys.admin.inscricoes(filtro),
    queryFn: ({ pageParam }) => unwrap(fetchInscricoesAction({ ...filtro, cursor: pageParam })),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.nextCursor ?? undefined,
    placeholderData: keepPreviousData,
    select: ({ pages }) => ({ items: pages.flatMap((page) => page.items), resumo: pages[0]!.resumo }),
  });
}
