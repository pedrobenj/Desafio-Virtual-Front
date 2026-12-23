"use client";

import { Pencil, Settings2, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { deleteDesafioAction } from "@/app/actions/admin-cadastros.actions";
import { ChallengeCover } from "@/components/brand/challenge-cover";
import { ProgressBar } from "@/components/motion/progress-bar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { DESAFIO_STATUS_LABEL } from "@/enums/desafio-status.enum";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { formatNumber, formatPeriod, pluralize } from "@/lib/utils/format";
import { queryKeys } from "@/lib/utils/query-keys";
import { seatsPercent } from "@/lib/utils/seats";
import { desafioTone } from "@/lib/utils/status-tone";
import type { DesafioAdmin } from "@/types/desafio.interface";

interface DesafioAdminCardProps {
  desafio: DesafioAdmin;
  onEdit: () => void;
}

export function DesafioAdminCard({ desafio, onEdit }: DesafioAdminCardProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const remove = useActionMutation(deleteDesafioAction, {
    invalidate: queryKeys.admin.all,
    successMessage: "Desafio excluído.",
    onSuccess: () => setIsConfirming(false),
    onError: () => setIsConfirming(false),
  });
  const people = pluralize(desafio.inscritos, "inscrito", "inscritos");
  return (
    <li className="bg-surface rounded-card flex flex-col overflow-hidden shadow-[0_1px_0_var(--edge)]">
      <div className="h-24">
        <ChallengeCover capa={desafio.capa} />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <strong className="display min-w-0 text-2xl">{desafio.nome}</strong>
          <span className="flex flex-wrap gap-1.5">
            <Badge tone={desafioTone[desafio.status]}>{DESAFIO_STATUS_LABEL[desafio.status]}</Badge>
            {!desafio.publicado && <Badge tone="warning">Não publicado</Badge>}
          </span>
        </div>
        <p className="text-muted">{formatPeriod(desafio.inicio, desafio.fim)}</p>
        <ProgressBar value={seatsPercent(desafio)} barClassName="bg-chart" />
        <p className="flex-1">
          {desafio.vagasTotais === null ? `${people}, vagas ilimitadas` : `${people} de ${formatNumber(desafio.vagasTotais)} vagas`}
          {!desafio.inscricoesAbertas && ". Inscrições fechadas"}
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1 px-2" onClick={onEdit}>
            <Pencil aria-hidden="true" className="!size-[18px]" /> Editar
          </Button>
          <Button asChild variant="outline" size="sm" className="flex-1 px-2">
            <Link href={`/admin/desafios/${desafio.id}`}>
              <Settings2 aria-hidden="true" className="!size-[18px]" /> Configurar
            </Link>
          </Button>
          <Button variant="soft" size="icon" className="text-danger" aria-label={`Excluir ${desafio.nome}`} onClick={() => setIsConfirming(true)}>
            <Trash2 aria-hidden="true" />
          </Button>
        </div>
      </div>
      <ConfirmDialog
        open={isConfirming}
        onOpenChange={setIsConfirming}
        title="Excluir desafio?"
        description={`O ${desafio.nome} sai do site e do painel. Só dá para excluir desafio sem inscrições.`}
        confirmLabel="Excluir desafio"
        isDestructive
        isLoading={remove.isPending}
        onConfirm={() => remove.mutate(desafio.id)}
      />
    </li>
  );
}
