"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchSituacaoPedidoAction } from "@/app/actions/publico.actions";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";
import type { PedidoPublico } from "@/types/loja.interface";

const POLL_MS = 5000;

export function useSituacaoPedido(initial: PedidoPublico) {
  return useQuery({
    queryKey: queryKeys.situacaoPedido(initial.codigo),
    queryFn: () => unwrap(fetchSituacaoPedidoAction(initial.codigo)),
    initialData: initial,
    refetchInterval: (query) => (query.state.data?.status === "aguardando" ? POLL_MS : false),
  });
}
