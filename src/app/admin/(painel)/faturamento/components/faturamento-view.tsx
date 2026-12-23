"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { fetchFaturamentoAction } from "@/app/actions/admin-vendas.actions";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { queryKeys } from "@/lib/utils/query-keys";
import { unwrap } from "@/lib/utils/unwrap";
import { FaturamentoContent } from "./faturamento-content";

export function FaturamentoView() {
  const [mes, setMes] = useState<string | null>(null);
  const query = useQuery({
    queryKey: queryKeys.admin.faturamento(mes),
    queryFn: () => unwrap(fetchFaturamentoAction(mes)),
    placeholderData: keepPreviousData,
  });
  return (
    <QueryState query={query} skeleton={<SkeletonList count={4} itemClassName="h-40" />}>
      {(faturamento) => <FaturamentoContent faturamento={faturamento} mes={mes} onMonthChange={setMes} />}
    </QueryState>
  );
}
