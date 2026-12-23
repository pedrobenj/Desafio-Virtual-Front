"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchPendenciasAction } from "@/app/actions/admin-pendencias.actions";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";

export function usePendencias() {
  return useQuery({
    queryKey: queryKeys.admin.pendencias,
    queryFn: () => unwrap(fetchPendenciasAction()),
    // Quem volta de uma lista espera ver o que acabou de resolver já fora daqui.
    refetchOnMount: "always",
  });
}
