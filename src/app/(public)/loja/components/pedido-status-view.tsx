"use client";

import { simulatePedidoPaymentAction } from "@/app/actions/publico.actions";
import { PaymentBox } from "@/components/participant/payment-box";
import { Button } from "@/components/ui/button";
import { PEDIDO_STATUS_LABEL } from "@/enums/pedido-status.enum";
import { useSituacaoPedido } from "@/hooks/data/use-situacao-pedido";
import { formatMoney } from "@/lib/utils/format";
import type { PedidoPublico } from "@/types/loja.interface";

interface PedidoStatusViewProps {
  initial: PedidoPublico;
  onClose: () => void;
}

export function PedidoStatusView({ initial, onClose }: PedidoStatusViewProps) {
  const query = useSituacaoPedido(initial);
  const pedido = query.data;
  if (pedido.status === "aguardando" && pedido.cobranca) {
    return (
      <PaymentBox
        cobranca={pedido.cobranca}
        valorCentavos={pedido.totalCentavos}
        simulate={() => simulatePedidoPaymentAction(pedido.codigo)}
        onSimulated={() => void query.refetch()}
      />
    );
  }
  return (
    <div role="status" className="flex flex-col gap-3">
      <p className="text-lg">
        Pedido {pedido.codigo}, de {formatMoney(pedido.totalCentavos)}: <strong>{PEDIDO_STATUS_LABEL[pedido.status].toLowerCase()}</strong>.
      </p>
      <p className="text-muted">Guarde o número do pedido. O envio é para o endereço informado.</p>
      <Button block onClick={onClose}>
        Pronto
      </Button>
    </div>
  );
}
