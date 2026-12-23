"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchSituacaoInscricaoAction } from "@/app/actions/publico.actions";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";
import type { InscricaoPublica } from "@/types/inscricao.interface";

const POLL_MS = 5000;

/** A tela só pergunta; quem confirma o pagamento é o webhook na API. */
export function useSituacaoInscricao(initial: InscricaoPublica) {
  return useQuery({
    queryKey: queryKeys.situacaoInscricao(initial.codigo),
    queryFn: () => unwrap(fetchSituacaoInscricaoAction(initial.codigo)),
    initialData: initial,
    refetchInterval: (query) => (query.state.data?.status === "aguardando_pagamento" ? POLL_MS : false),
  });
}
