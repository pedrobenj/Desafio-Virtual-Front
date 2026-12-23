"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchSituacaoCompraComboAction } from "@/app/actions/publico.actions";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";
import type { CompraComboPublica } from "@/types/combo-publico.interface";

const POLL_MS = 5000;

/** Como na inscrição: a tela só pergunta, quem confirma é a API. */
export function useSituacaoCompraCombo(initial: CompraComboPublica) {
  return useQuery({
    queryKey: queryKeys.situacaoCompraCombo(initial.codigo),
    queryFn: () => unwrap(fetchSituacaoCompraComboAction(initial.codigo)),
    initialData: initial,
    refetchInterval: (query) => (query.state.data?.status === "aguardando_pagamento" ? POLL_MS : false),
  });
}
