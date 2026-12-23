"use client";

import { changeEntregasStatusAction } from "@/app/actions/admin-resultados.actions";
import { BulkBar } from "@/components/admin/bulk-bar";
import { BulkStart } from "@/components/admin/bulk-start";
import { ENTREGA_LOTE_NEXT, ENTREGA_STATUS_LABEL, type EntregaStatus } from "@/enums/entrega-status.enum";
import { useBulkStatus } from "@/hooks/data/use-bulk-status";
import { useBulkSelection } from "@/hooks/use-bulk-selection";
import { pluralize } from "@/lib/utils/format";
import type { Entrega } from "@/types/resultado.interface";
import { CidadeCard } from "./cidade-card";

const ACTION_LABEL: Record<EntregaStatus, string> = {
  pendente: "Voltar para pendentes",
  separada: "Marcar como separadas",
  enviada: "Enviadas",
  entregue: "Entregues",
};

interface EntregasListProps {
  entregas: Entrega[];
  showDesafio: boolean;
  /** Identifica o filtro atual. */
  scope: string;
}

/** Pessoas por cidade. Só a medalha de quem concluiu pode ser marcada. */
export function EntregasList({ entregas, showDesafio, scope }: EntregasListProps) {
  const selection = useBulkSelection(
    entregas.map(({ inscricaoId: id, status, situacao }) => ({ id, status, isEligible: situacao === "concluido" && ENTREGA_LOTE_NEXT[status].length > 0 })),
    scope,
  );
  const { selected, status } = selection;
  const change = useBulkStatus<EntregaStatus>(changeEntregasStatusAction, {
    message: (count, to) => `${pluralize(count, "medalha", "medalhas")}: ${ENTREGA_STATUS_LABEL[to].toLowerCase()}.`,
    canUndo: true,
    onDone: selection.stop,
  });
  const cidades = [...Map.groupBy(entregas, (item) => [item.cidade, item.uf].filter(Boolean).join(", "))];
  return (
    <>
      {selection.canStart && !selection.isActive && <BulkStart onStart={selection.start} />}
      <div className="grid gap-3 lg:grid-cols-2 lg:items-start">
        {cidades.map(([cidade, items]) => (
          <CidadeCard key={cidade} cidade={cidade} entregas={items} showDesafio={showDesafio} selection={selection.isActive ? selection : undefined} isSaving={change.isPending} />
        ))}
      </div>
      {selection.isActive && (
        <BulkBar
          selection={selection}
          labels={ENTREGA_STATUS_LABEL}
          actions={status ? ENTREGA_LOTE_NEXT[status].map((to) => ({ status: to, label: ACTION_LABEL[to] })) : []}
          isSaving={change.isPending}
          onAction={(to) => status && change.mutate({ ids: selected, status: to, statusEsperado: status })}
        />
      )}
    </>
  );
}
