"use client";

import { useState } from "react";
import { changePedidosStatusAction } from "@/app/actions/admin-vendas.actions";
import { BulkBar } from "@/components/admin/bulk-bar";
import { BulkStart } from "@/components/admin/bulk-start";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { PEDIDO_LOTE_NEXT, PEDIDO_STATUS_LABEL, type PedidoLoteStatus, type PedidoStatus } from "@/enums/pedido-status.enum";
import { useBulkStatus } from "@/hooks/data/use-bulk-status";
import { useBulkSelection, type BulkItem } from "@/hooks/use-bulk-selection";
import { pluralize } from "@/lib/utils/format";
import type { PedidoAdmin } from "@/types/loja.interface";
import { PedidoCard } from "./pedido-card";

const ACTION_LABEL: Record<PedidoLoteStatus, string> = {
  separado: "Marcar como separados",
  enviado: "Marcar como enviados",
  entregue: "Marcar como entregues",
};

interface PedidosListProps {
  pedidos: PedidoAdmin[];
  /** Identifica o filtro atual. */
  scope: string;
}

export function PedidosList({ pedidos, scope }: PedidosListProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const toBulkItem = ({ id, status }: PedidoAdmin): BulkItem<PedidoStatus> => ({ id, status, isEligible: PEDIDO_LOTE_NEXT[status] !== undefined });
  const selection = useBulkSelection(pedidos.map(toBulkItem), scope);
  const { selected, status } = selection;
  const next = status ? PEDIDO_LOTE_NEXT[status] : undefined;
  const change = useBulkStatus<PedidoStatus>(changePedidosStatusAction, {
    message: (count, to) => `${pluralize(count, "pedido", "pedidos")}: ${PEDIDO_STATUS_LABEL[to].toLowerCase()}.`,
    onDone: () => {
      setIsConfirming(false);
      selection.stop();
    },
  });
  const itens = pedidos.filter((pedido) => selected.includes(pedido.id)).flatMap((pedido) => pedido.itens);
  const units = itens.reduce((sum, item) => sum + item.quantidade, 0);
  return (
    <>
      {selection.canStart && !selection.isActive && <BulkStart onStart={selection.start} />}
      <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {pedidos.map((pedido) => {
          const item = toBulkItem(pedido);
          return (
            <PedidoCard
              key={pedido.id}
              pedido={pedido}
              selection={
                selection.isActive
                  ? { isSelected: selection.isSelected(pedido.id), disabled: change.isPending || selection.isDisabled(item), onToggle: () => selection.toggle(item) }
                  : undefined
              }
            />
          );
        })}
      </ul>
      {selection.isActive && (
        <BulkBar
          selection={selection}
          labels={PEDIDO_STATUS_LABEL}
          actions={next ? [{ status: next, label: ACTION_LABEL[next] }] : []}
          isSaving={change.isPending}
          onAction={() => setIsConfirming(true)}
        />
      )}
      {next && status && (
        <ConfirmDialog
          open={isConfirming}
          onOpenChange={setIsConfirming}
          title={`${ACTION_LABEL[next]}?`}
          description={`${pluralize(selected.length, "pedido", "pedidos")}, com ${pluralize(units, "item", "itens")}. Pedido não volta para a etapa anterior.`}
          confirmLabel={ACTION_LABEL[next]}
          isLoading={change.isPending}
          onConfirm={() => change.mutate({ ids: selected, status: next, statusEsperado: status })}
        />
      )}
    </>
  );
}
