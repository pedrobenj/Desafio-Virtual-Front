"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchDashboardAction } from "@/app/actions/admin-cadastros.actions";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";

export function useDashboard(desafioId: string) {
  return useQuery({
    queryKey: queryKeys.admin.dashboard(desafioId),
    queryFn: () => unwrap(fetchDashboardAction(desafioId)),
  });
}
