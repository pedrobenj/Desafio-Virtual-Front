"use client";

import { Pencil } from "lucide-react";
import { useState } from "react";
import { fetchParticipanteAction } from "@/app/actions/admin-cadastros.actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QueryState } from "@/components/ui/query-state";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { SkeletonList } from "@/components/ui/skeleton-list";
import { WhatsappButton } from "@/components/ui/whatsapp-button";
import { INSCRICAO_STATUS_LABEL } from "@/enums/inscricao-status.enum";
import { useAdminQuery } from "@/hooks/data/use-admin-query";
import { formatCep, formatKm, formatPhone, pluralize } from "@/lib/utils/format";
import { queryKeys } from "@/lib/utils/query-keys";
import { inscricaoTone } from "@/lib/utils/status-tone";
import { ParticipanteForm } from "./participante-form";

interface ParticipanteDialogProps {
  id: string;
  /** Abre direto na edição, para quem vem da conferência. */
  startEditing?: boolean;
  onClose: () => void;
}

export function ParticipanteDialog({ id, startEditing = false, onClose }: ParticipanteDialogProps) {
  const [isEditing, setIsEditing] = useState(startEditing);
  const query = useAdminQuery(queryKeys.admin.participante(id), () => fetchParticipanteAction(id));
  const finishEditing = () => (startEditing ? onClose() : setIsEditing(false));
  return (
    <ResponsiveDialog open onOpenChange={(open) => !open && onClose()} title={isEditing ? "Editar cadastro" : (query.data?.nome ?? "Participante")}>
      <QueryState query={query} skeleton={<SkeletonList count={2} itemClassName="h-24" />}>
        {(ficha) =>
          isEditing ? (
            <ParticipanteForm ficha={ficha} onSaved={finishEditing} />
          ) : (
            <>
              <p className="text-muted -mt-2">
                {formatPhone(ficha.whatsapp)}
                <br />
                {ficha.cidade}, {ficha.cep ? `CEP ${formatCep(ficha.cep)}` : "CEP não informado"}
              </p>
              <p className="font-semibold">
                {formatKm(ficha.distanciaMetros, 1)} somados, {pluralize(ficha.medalhas, "medalha", "medalhas")}
              </p>
              <ul className="flex flex-col gap-2">
                {ficha.inscricoes.map((item) => (
                  <li key={item.id} className="bg-surface-muted rounded-control flex flex-wrap items-center justify-between gap-2 p-3">
                    <span className="min-w-0">
                      <strong>{item.desafioNome}</strong>
                      <span className="text-muted block text-[15px]">
                        {formatKm(item.distanciaMetros)} de {formatKm(item.metaMetros)}
                      </span>
                    </span>
                    <Badge tone={inscricaoTone[item.status]}>{INSCRICAO_STATUS_LABEL[item.status]}</Badge>
                  </li>
                ))}
              </ul>
              <WhatsappButton name={ficha.nome} phone={ficha.whatsapp} label="Chamar no WhatsApp" />
              <Button block variant="outline" size="md" onClick={() => setIsEditing(true)}>
                <Pencil aria-hidden="true" /> Editar cadastro
              </Button>
            </>
          )
        }
      </QueryState>
    </ResponsiveDialog>
  );
}
