"use client";

import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { deleteInscricaoAction } from "@/app/actions/admin-cadastros.actions";
import { RunnerIcon } from "@/components/brand/runner-icon";
import { LancarKmDialog } from "@/components/km/lancar-km-dialog";
import { ProgressBar } from "@/components/motion/progress-bar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { WhatsappButton } from "@/components/ui/whatsapp-button";
import { FORMA_PAGAMENTO_LABEL } from "@/enums/forma-pagamento.enum";
import { INSCRICAO_STATUS_LABEL } from "@/enums/inscricao-status.enum";
import { MODALIDADE_LABEL } from "@/enums/modalidade.enum";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { formatDay, formatKm, formatMoney, formatPercent, formatPhone } from "@/lib/utils/format";
import { queryKeys } from "@/lib/utils/query-keys";
import { inscricaoTone } from "@/lib/utils/status-tone";
import type { InscricaoAdmin } from "@/types/admin-inscricao.interface";
import { EditInscricaoDialog } from "./edit-inscricao-dialog";

interface InscricaoDetailDialogProps {
  inscricao: InscricaoAdmin | null;
  onClose: () => void;
}

export function InscricaoDetailDialog({ inscricao, onClose }: InscricaoDetailDialogProps) {
  const [step, setStep] = useState<"detail" | "edit" | "run" | "delete">("detail");
  const remove = useActionMutation(deleteInscricaoAction, {
    invalidate: queryKeys.admin.all,
    successMessage: "Inscrição excluída.",
    onSuccess: onClose,
  });
  if (!inscricao) return null;
  const { participante, progresso } = inscricao;
  const closeStep = (open: boolean) => !open && onClose();
  if (step === "edit") return <EditInscricaoDialog open onOpenChange={closeStep} inscricao={inscricao} />;
  if (step === "run") return <LancarKmDialog open onOpenChange={closeStep} inscricao={inscricao} />;
  if (step === "delete") {
    return (
      <ConfirmDialog
        open
        onOpenChange={closeStep}
        title="Excluir inscrição?"
        description={`A inscrição de ${participante.nome} e os km dela saem do desafio. Não dá para desfazer.`}
        confirmLabel="Excluir inscrição"
        isDestructive
        isLoading={remove.isPending}
        onConfirm={() => remove.mutate(inscricao.id)}
      />
    );
  }
  return (
    <ResponsiveDialog
      open
      onOpenChange={closeStep}
      title={participante.nome}
      description={`${formatPhone(participante.whatsapp)}, ${participante.cidade}`}
    >
      <Badge tone={inscricaoTone[inscricao.status]} className="self-start">
        {INSCRICAO_STATUS_LABEL[inscricao.status]}
      </Badge>
      <p>
        {inscricao.desafio.nome}, inscrição {inscricao.codigo}
        <br />
        {MODALIDADE_LABEL[inscricao.modalidade]}, {formatDay(inscricao.data)}
        <br />
        {formatMoney(inscricao.valorCentavos)}
        {inscricao.formaPagamento && `, ${FORMA_PAGAMENTO_LABEL[inscricao.formaPagamento]}`}
      </p>
      <div className="flex flex-col gap-1.5">
        <ProgressBar value={progresso.percentual} label="Progresso da meta" />
        <p className="text-muted">
          {formatKm(progresso.distanciaMetros)} de {formatKm(progresso.metaMetros)}, {formatPercent(Math.floor(progresso.percentual))}
        </p>
      </div>
      <Button block disabled={!inscricao.lancamento.permitido} onClick={() => setStep("run")}>
        <RunnerIcon /> Lançar km
      </Button>
      {inscricao.lancamento.motivoBloqueio && <p className="text-muted -mt-2">{inscricao.lancamento.motivoBloqueio}</p>}
      <WhatsappButton name={participante.nome} phone={participante.whatsapp} label="Chamar no WhatsApp" />
      <div className="grid grid-cols-2 gap-2.5">
        <Button variant="outline" size="md" onClick={() => setStep("edit")}>
          <Pencil aria-hidden="true" /> Editar
        </Button>
        <Button variant="outline" size="md" className="text-danger" onClick={() => setStep("delete")}>
          <Trash2 aria-hidden="true" /> Excluir
        </Button>
      </div>
    </ResponsiveDialog>
  );
}
