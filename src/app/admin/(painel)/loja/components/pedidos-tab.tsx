"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { fetchPedidosAction } from "@/app/actions/admin-vendas.actions";
import { ChipGroup } from "@/components/ui/chip-group";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryState } from "@/components/ui/query-state";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { PEDIDO_STATUS, PEDIDO_STATUS_LABEL, type PedidoStatus } from "@/enums/pedido-status.enum";
import { queryKeys } from "@/lib/utils/query-keys";
import { toOptions } from "@/lib/utils/to-options";
import { unwrap } from "@/lib/utils/unwrap";
import { PedidoCard } from "./pedido-card";

const FILTERS = [{ value: null, label: "Todos" }, ...toOptions(PEDIDO_STATUS, PEDIDO_STATUS_LABEL)];

export function PedidosTab() {
  const [status, setStatus] = useState<PedidoStatus | null>(null);
  const query = useQuery({
    queryKey: queryKeys.admin.pedidos(status),
    queryFn: () => unwrap(fetchPedidosAction(status)),
    placeholderData: keepPreviousData,
  });
  return (
    <>
      <ChipGroup<PedidoStatus | null> label="Etapa" options={FILTERS} isSelected={(value) => value === status} onSelect={setStatus} />
      <QueryState
        query={query}
        skeleton={<SkeletonList count={3} itemClassName="h-48" />}
        isEmpty={(items) => items.length === 0}
        empty={<EmptyState title="Nenhum pedido" description="Não há pedidos nesta etapa." />}
      >
        {(items) => (
          <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {items.map((pedido) => (
              <PedidoCard key={pedido.id} pedido={pedido} />
            ))}
          </ul>
        )}
      </QueryState>
    </>
  );
}
