"use client";

import { useState } from "react";
import { changePedidoStatusAction } from "@/app/actions/admin-vendas.actions";
import { SelectToggle } from "@/components/admin/select-toggle";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { PEDIDO_FLOW, PEDIDO_STATUS_LABEL, type PedidoStatus } from "@/enums/pedido-status.enum";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { formatDay, formatMoney } from "@/lib/utils/format";
import { queryKeys } from "@/lib/utils/query-keys";
import type { PedidoAdmin } from "@/types/loja.interface";
import { PedidoSteps } from "./pedido-steps";

const NEXT_LABEL: Partial<Record<PedidoStatus, string>> = {
  pago: "Confirmar pagamento",
  separado: "Marcar como separado",
  enviado: "Marcar como enviado",
  entregue: "Marcar como entregue",
};

interface PedidoCardProps {
  pedido: PedidoAdmin;
  /** Presente enquanto a pessoa marca vários: a caixa entra no lugar do botão da etapa. */
  selection?: { isSelected: boolean; disabled: boolean; onToggle: () => void };
}

export function PedidoCard({ pedido, selection }: PedidoCardProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const { status } = pedido;
  const next = status === "cancelado" ? undefined : PEDIDO_FLOW[PEDIDO_FLOW.indexOf(status) + 1];
  const advance = useActionMutation((to: PedidoStatus) => changePedidoStatusAction(pedido.id, { status: to, statusEsperado: status }), {
    invalidate: queryKeys.admin.all,
    successMessage: (data) => `Pedido ${data.codigo}: ${PEDIDO_STATUS_LABEL[data.status].toLowerCase()}.`,
    onSuccess: () => setIsConfirming(false),
    onError: () => setIsConfirming(false),
  });
  return (
    <li className="bg-surface rounded-card flex flex-col gap-3 p-4 shadow-[0_1px_0_var(--edge)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-xl font-bold">{pedido.participanteNome}</h2>
          <p className="text-muted">
            {pedido.codigo}, {formatDay(pedido.data)}
            <br />
            {[pedido.cidade, pedido.uf].filter(Boolean).join(", ")}
          </p>
        </div>
        <strong className="flex-none text-lg tabular-nums">{formatMoney(pedido.totalCentavos)}</strong>
      </div>
      <p className="flex-1">{pedido.itens.map((item) => `${item.quantidade} × ${item.nome}`).join(", ")}</p>
      <PedidoSteps status={status} />
      {selection && <SelectToggle name={`Pedido ${pedido.codigo}, de ${pedido.participanteNome}`} label={selection.isSelected ? "Marcado" : "Marcar"} {...selection} />}
      {next && !selection && (
        <Button size="md" block onClick={() => setIsConfirming(true)}>
          {NEXT_LABEL[next]}
        </Button>
      )}
      {next && (
        <ConfirmDialog
          open={isConfirming}
          onOpenChange={setIsConfirming}
          title={`${NEXT_LABEL[next]}?`}
          description={`Pedido ${pedido.codigo}, de ${pedido.participanteNome}. O pedido não volta para a etapa anterior.`}
          confirmLabel={NEXT_LABEL[next]!}
          isLoading={advance.isPending}
          onConfirm={() => advance.mutate(next)}
        />
      )}
    </li>
  );
}
