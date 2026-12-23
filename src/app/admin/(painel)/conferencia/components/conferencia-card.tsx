"use client";

import { useState } from "react";
import { resolveConferenciaAction } from "@/app/actions/admin-cadastros.actions";
import { AnimatedItem } from "@/components/motion/animated-item";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { CONFERENCIA_TIPO_LABEL } from "@/enums/conferencia-tipo.enum";
import { useActionMutation } from "@/hooks/data/use-action-mutation";
import { formatPhone } from "@/lib/utils/format";
import { queryKeys } from "@/lib/utils/query-keys";
import type { Conferencia, ResolverConferenciaRequest } from "@/types/participante.interface";

interface ConferenciaCardProps {
  conferencia: Conferencia;
  onEdit: () => void;
}

export function ConferenciaCard({ conferencia, onEdit }: ConferenciaCardProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const { tipo, participante, atual, sugestao } = conferencia;
  const isDuplicate = tipo === "possivel_duplicado";
  const resolve = useActionMutation((acao: ResolverConferenciaRequest["acao"]) => resolveConferenciaAction(conferencia.id, { acao }), {
    invalidate: queryKeys.admin.all,
    successMessage: "Cadastro conferido.",
    onSuccess: () => setIsConfirming(false),
    onError: () => setIsConfirming(false),
  });
  return (
    <AnimatedItem className="bg-surface rounded-card flex flex-col gap-3 p-4 shadow-[0_1px_0_var(--edge)]">
      <Badge tone="warning" className="self-start">
        {CONFERENCIA_TIPO_LABEL[tipo]}
      </Badge>
      <div>
        <h2 className="text-xl font-bold">{participante.nome}</h2>
        <p className="text-muted">{formatPhone(participante.whatsapp)}</p>
      </div>
      <dl className="flex-1">
        <dt className="text-muted text-[15px]">Está assim</dt>
        <dd className="font-semibold">{atual}</dd>
        {sugestao && (
          <>
            <dt className="text-muted mt-2 text-[15px]">{isDuplicate ? "Já existe" : "Pelo CEP, seria"}</dt>
            <dd className="font-semibold">{sugestao}</dd>
          </>
        )}
      </dl>
      {sugestao && (
        <Button block size="md" isLoading={resolve.isPending} onClick={() => (isDuplicate ? setIsConfirming(true) : resolve.mutate("aceitar_sugestao"))}>
          {isDuplicate ? "Juntar cadastros" : "Usar a cidade do CEP"}
        </Button>
      )}
      <div className="grid grid-cols-2 gap-2.5">
        <Button variant="outline" size="md" onClick={onEdit}>
          Editar
        </Button>
        <Button variant="outline" size="md" disabled={resolve.isPending} onClick={() => resolve.mutate("esta_certo")}>
          Está certo
        </Button>
      </div>
      <ConfirmDialog
        open={isConfirming}
        onOpenChange={setIsConfirming}
        title="Juntar cadastros?"
        description={`As inscrições e os km de ${participante.nome} passam para um cadastro só. Não dá para desfazer.`}
        confirmLabel="Juntar cadastros"
        isLoading={resolve.isPending}
        onConfirm={() => resolve.mutate("aceitar_sugestao")}
      />
    </AnimatedItem>
  );
}
