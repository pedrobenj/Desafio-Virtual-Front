import { Badge } from "@/components/ui/badge";
import { PEDIDO_FLOW, PEDIDO_STATUS_LABEL, type PedidoStatus } from "@/enums/pedido-status.enum";
import { cn } from "@/lib/utils/cn";

interface PedidoStepsProps {
  status: PedidoStatus;
}

/** Etapa atual em texto; as barras só reforçam. */
export function PedidoSteps({ status }: PedidoStepsProps) {
  if (status === "cancelado") {
    return (
      <Badge tone="danger" className="self-start">
        {PEDIDO_STATUS_LABEL.cancelado}
      </Badge>
    );
  }
  const current = PEDIDO_FLOW.indexOf(status);
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-semibold">
        {PEDIDO_STATUS_LABEL[status]}
        <span className="text-muted font-normal">
          , etapa {current + 1} de {PEDIDO_FLOW.length}
        </span>
      </span>
      <span aria-hidden="true" className="flex gap-1">
        {PEDIDO_FLOW.map((step, index) => (
          <span key={step} className="bg-track h-2 flex-1 overflow-hidden rounded-full">
            <span className={cn("bg-success block h-full origin-left transition-transform duration-300 ease-out", index > current && "scale-x-0")} />
          </span>
        ))}
      </span>
    </div>
  );
}
