"use client";

import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { fetchParticipantesAction } from "@/app/actions/admin-cadastros.actions";
import type { SegmentoParticipante } from "@/enums/segmento-participante.enum";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";

export function useParticipantes(busca: string, segmento: SegmentoParticipante) {
  const filtro = { busca: useDebouncedValue(busca.trim()) || undefined, segmento };
  return useInfiniteQuery({
    queryKey: queryKeys.admin.participantes(filtro),
    queryFn: ({ pageParam }) => unwrap(fetchParticipantesAction({ ...filtro, cursor: pageParam })),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.nextCursor ?? undefined,
    placeholderData: keepPreviousData,
    select: ({ pages }) => ({ items: pages.flatMap((page) => page.items), resumo: pages[0]!.resumo }),
  });
}
