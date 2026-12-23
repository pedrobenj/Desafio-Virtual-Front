"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchPainelDetalheAction } from "@/app/actions/painel.actions";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";
import type { PainelDetalhe } from "@/types/painel.interface";

export function usePainel(initial: PainelDetalhe) {
  return useQuery({
    queryKey: queryKeys.painel(initial.codigo),
    queryFn: () => unwrap(fetchPainelDetalheAction(initial.codigo)),
    initialData: initial,
  });
}
