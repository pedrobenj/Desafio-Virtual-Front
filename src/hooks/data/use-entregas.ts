"use client";

import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { fetchEntregasAction } from "@/app/actions/admin-resultados.actions";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";
import type { FiltroEntregas } from "@/types/resultado.interface";

export function useEntregas(filtro: FiltroEntregas) {
  return useInfiniteQuery({
    queryKey: queryKeys.admin.entregas(filtro),
    queryFn: ({ pageParam }) => unwrap(fetchEntregasAction({ ...filtro, cursor: pageParam })),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.nextCursor ?? undefined,
    placeholderData: keepPreviousData,
    select: ({ pages }) => ({ ...pages[0]!, items: pages.flatMap((page) => page.items) }),
  });
}
