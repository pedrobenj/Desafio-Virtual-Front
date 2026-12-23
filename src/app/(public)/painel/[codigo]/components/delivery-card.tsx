import { Truck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ENTREGA_STATUS_LABEL } from "@/enums/entrega-status.enum";
import { FORMA_ENTREGA_LABEL } from "@/enums/forma-entrega.enum";
import type { EntregaResumo } from "@/types/painel.interface";

interface DeliveryCardProps {
  entrega: EntregaResumo;
}

export function DeliveryCard({ entrega }: DeliveryCardProps) {
  return (
    <Card className="flex items-center gap-4">
      <Truck className="text-highlight size-8 flex-none" aria-hidden="true" />
      <div>
        <strong className="text-lg">Medalha: {ENTREGA_STATUS_LABEL[entrega.status].toLowerCase()}</strong>
        <p className="text-muted">
          {FORMA_ENTREGA_LABEL[entrega.forma]}
          {entrega.codigoRastreio && `, rastreio ${entrega.codigoRastreio}`}
        </p>
      </div>
    </Card>
  );
}
