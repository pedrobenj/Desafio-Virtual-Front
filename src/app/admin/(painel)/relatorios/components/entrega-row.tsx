"use client";

import { changeEntregaStatusAction } from "@/app/actions/admin-resultados.actions";
import { SelectToggle } from "@/components/admin/select-toggle";
import { StatusPicker } from "@/components/admin/status-picker";
import { ENTREGA_LOTE_NEXT, ENTREGA_STATUS, ENTREGA_STATUS_LABEL, type EntregaStatus } from "@/enums/entrega-status.enum";
import { FORMA_ENTREGA_LABEL } from "@/enums/forma-entrega.enum";
import { SITUACAO_PARTICIPACAO_LABEL } from "@/enums/situacao-participacao.enum";
import type { BulkSelection } from "@/hooks/use-bulk-selection";
import { useStatusChange } from "@/hooks/data/use-status-change";
import { formatKm } from "@/lib/utils/format";
import { entregaTone } from "@/lib/utils/status-tone";
import type { Entrega } from "@/types/resultado.interface";

interface EntregaRowProps {
  entrega: Entrega;
  /** Com vários desafios juntos, diz de qual é a medalha. */
  showDesafio: boolean;
  selection?: BulkSelection<EntregaStatus>;
  isSaving: boolean;
}

export function EntregaRow({ entrega, showDesafio, selection, isSaving }: EntregaRowProps) {
  const change = useStatusChange<EntregaStatus>(
    changeEntregaStatusAction,
    (status) => `Medalha de ${entrega.participanteNome}: ${ENTREGA_STATUS_LABEL[status].toLowerCase()}.`,
  );
  const bulkItem = { id: entrega.inscricaoId, status: entrega.status, isEligible: ENTREGA_LOTE_NEXT[entrega.status].length > 0 };
  return (
    <li className="flex items-center justify-between gap-3 py-3">
      <div className="min-w-0">
        <strong>{entrega.participanteNome}</strong>
        <span className="text-muted block text-[15px]">
          {showDesafio && (
            <>
              {entrega.desafioNome}
              <br />
            </>
          )}
          {formatKm(entrega.distanciaMetros, 1)} de {formatKm(entrega.metaMetros)}
          <br />
          {FORMA_ENTREGA_LABEL[entrega.forma]}
        </span>
      </div>
      {entrega.situacao === "concluido" ? (
        <div className="flex w-36 flex-none">
          {selection ? (
            <SelectToggle
              name={`Medalha de ${entrega.participanteNome}`}
              label={ENTREGA_STATUS_LABEL[entrega.status]}
              isSelected={selection.isSelected(bulkItem.id)}
              disabled={isSaving || selection.isDisabled(bulkItem)}
              onToggle={() => selection.toggle(bulkItem)}
            />
          ) : (
            <StatusPicker
              title={`Entrega para ${entrega.participanteNome}`}
              status={entrega.status}
              statuses={ENTREGA_STATUS}
              labels={ENTREGA_STATUS_LABEL}
              tones={entregaTone}
              isSaving={change.isPending}
              onChange={(to) => change.mutate({ id: entrega.inscricaoId, from: entrega.status, to })}
            />
          )}
        </div>
      ) : (
        <span className="text-muted w-28 flex-none text-right text-[15px]">
          {entrega.situacao === "ativo" ? "Meta em curso" : SITUACAO_PARTICIPACAO_LABEL[entrega.situacao]}
        </span>
      )}
    </li>
  );
}
