"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchMunicipiosAction } from "@/app/actions/publico.actions";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";

export function useMunicipios(uf: string) {
  return useQuery({
    queryKey: queryKeys.municipios(uf),
    queryFn: () => unwrap(fetchMunicipiosAction(uf)),
    enabled: uf.length === 2,
    staleTime: Infinity,
  });
}
