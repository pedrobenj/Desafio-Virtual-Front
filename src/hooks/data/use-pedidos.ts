"use client";

import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { fetchPedidosAction } from "@/app/actions/admin-vendas.actions";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";
import type { FiltroPedidos } from "@/types/loja.interface";

export function usePedidos(filtro: FiltroPedidos) {
  return useInfiniteQuery({
    queryKey: queryKeys.admin.pedidos(filtro),
    queryFn: ({ pageParam }) => unwrap(fetchPedidosAction({ ...filtro, cursor: pageParam })),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.nextCursor ?? undefined,
    placeholderData: keepPreviousData,
    select: ({ pages }) => ({ ...pages[0]!, items: pages.flatMap((page) => page.items) }),
  });
}
